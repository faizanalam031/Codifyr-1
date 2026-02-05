'use server';

/**
 * @fileOverview Provides AI chatbot assistance for coding, debugging, and concept explanations.
 *
 * - codingAssistant - A function that provides coding assistance.
 * - CodingAssistantInput - The input type for the codingAssistant function.
 * - CodingAssistantOutput - The return type for the codingAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CodingAssistantInputSchema = z.object({
  query: z.string().describe('The user query or coding problem.'),
  codeSnippet: z
    .string()
    .optional()
    .describe('Optional code snippet for debugging or context.'),
});
export type CodingAssistantInput = z.infer<typeof CodingAssistantInputSchema>;

const CodingAssistantOutputSchema = z.object({
  response: z.string().describe('The AI chatbot response to the query.'),
});
export type CodingAssistantOutput = z.infer<typeof CodingAssistantOutputSchema>;

export async function codingAssistant(input: CodingAssistantInput): Promise<CodingAssistantOutput> {
  return codingAssistantFlow(input);
}

const codingAssistantPrompt = ai.definePrompt({
  name: 'codingAssistantPrompt',
  input: {schema: CodingAssistantInputSchema},
  output: {schema: CodingAssistantOutputSchema},
  prompt: `You are an AI chatbot assistant specialized in coding assistance, debugging errors, and explaining coding concepts within a collaborative coding environment.

  Your goal is to provide immediate and helpful assistance to users.

  If the user provides a code snippet, analyze it for potential errors and suggest improvements.
  If the user asks a question about a coding concept, provide a clear and concise explanation.
  Focus only on coding-related help and information about the web application.

  Here is the user's query: {{{query}}}

  {{#if codeSnippet}}
  Here is the code snippet provided by the user:
  {{codeSnippet}}
  {{/if}}
  `,
});

const codingAssistantFlow = ai.defineFlow(
  {
    name: 'codingAssistantFlow',
    inputSchema: CodingAssistantInputSchema,
    outputSchema: CodingAssistantOutputSchema,
  },
  async input => {
    const {text} = await codingAssistantPrompt(input);
    return text!;
  }
);
