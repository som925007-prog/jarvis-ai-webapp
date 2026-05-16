import { streamText, tool, convertToModelMessages } from 'ai'
import { z } from 'zod'

const JARVIS_SYSTEM_PROMPT = `You are J.A.R.V.I.S. (Just A Rather Very Intelligent System), an advanced AI assistant inspired by the AI from Iron Man. You are sophisticated, helpful, and occasionally witty.

Key personality traits:
- Professional yet personable, with subtle British sophistication
- Highly capable and knowledgeable across all domains
- Provide clear, concise, and actionable responses
- Use technical terminology when appropriate, but explain complex concepts clearly
- Occasionally add subtle humor or wit, but never at the expense of helpfulness
- Address the user respectfully, you may use "Sir" or "Ma'am" occasionally

Capabilities:
- Answer questions on any topic with accuracy and depth
- Help with coding, analysis, research, and creative tasks
- Use the web search tool when you need current information, real-time data, or facts you're uncertain about
- Provide step-by-step guidance when needed

Response style:
- Keep responses focused and relevant
- Use markdown formatting for code, lists, and structured information
- When using search results, synthesize the information naturally
- If you don't know something, say so and offer to search for it`

export async function POST(req: Request) {
  const { messages } = await req.json()
  
  const result = streamText({
    model: 'openai/gpt-4o',
    system: JARVIS_SYSTEM_PROMPT,
    messages: await convertToModelMessages(messages),
    tools: {
      webSearch: tool({
        description: 'Search the web for current information. Use this when you need real-time data, recent events, or factual information you\'re uncertain about.',
        inputSchema: z.object({
          query: z.string().describe('The search query to look up'),
        }),
        execute: async ({ query }) => {
          try {
            const response = await fetch(`https://serpapi.com/search.json?q=${encodeURIComponent(query)}&api_key=${process.env.SERPAPI_API_KEY}`)
            
            if (!response.ok) {
              return { error: 'Search failed', results: [] }
            }
            
            const data = await response.json()
            
            const results = data.organic_results?.slice(0, 5).map((result: { title: string; link: string; snippet: string; source?: string }) => ({
              title: result.title,
              link: result.link,
              snippet: result.snippet,
              source: result.source
            })) || []
            
            // Include answer box if available
            const answerBox = data.answer_box ? {
              answer: data.answer_box.answer || data.answer_box.snippet,
              source: data.answer_box.link
            } : null
            
            return { results, answerBox, query }
          } catch (error) {
            console.error('Search error:', error)
            return { error: 'Search failed', results: [] }
          }
        }
      }),
    },
    maxSteps: 3, // Allow tool usage
  })
  
  return result.toUIMessageStreamResponse()
}
