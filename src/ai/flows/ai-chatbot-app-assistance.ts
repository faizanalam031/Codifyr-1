// This file is used to provide AI chatbot assistance for the CodeCollab application.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing AI chatbot assistance within the CodeCollab application.
 *
 * The chatbot is designed to answer user questions about the application's features and usage.
 *
 * - `appAssistance`: A function that takes a user query and returns an AI-generated response.
 * - `AppAssistanceInput`: The input type for the `appAssistance` function, which is a string representing the user's query.
 * - `AppAssistanceOutput`: The output type for the `appAssistance` function, which is a string containing the AI's response.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AppAssistanceInputSchema = z
  .string()
  .describe('The user query or question about the application.');
export type AppAssistanceInput = z.infer<typeof AppAssistanceInputSchema>;

const AppAssistanceOutputSchema = z
  .string()
  .describe('The AI-generated response to the user query.');
export type AppAssistanceOutput = z.infer<typeof AppAssistanceOutputSchema>;

export async function appAssistance(input: AppAssistanceInput): Promise<AppAssistanceOutput> {
  return appAssistanceFlow(input);
}

const appAssistancePrompt = ai.definePrompt({
  name: 'appAssistancePrompt',
  input: {schema: AppAssistanceInputSchema},
  output: {schema: AppAssistanceOutputSchema},
  prompt: `You are a chatbot assistant for the CodeCollab application, a collaborative coding platform.
  Your role is to answer user questions about the application's features, usage, and available functionalities.
  Focus on providing clear, concise, and helpful information related to the application and coding-related topics.
  Do not answer any question outside of this scope.

  Here are some example questions and answers to help guide you:

  Question: How do I create a group?
  Answer: To create a group, navigate to the "Create / Manage Group" section, provide a group name, and add members by their username or email.

  Question: How do I use the collaborative editor?
  Answer: Once you're in a group, you'll find a shared real-time code editor. Members can code together simultaneously, and the application tracks individual contributions.

  Question: How do I update my profile?
  Answer: Go to the "Account Section" to update your profile information, including your coding skills, skill level, and preferred languages.

  User Query: {{{$input}}}
  `, // Access the input using {{$input}}
});

const appAssistanceFlow = ai.defineFlow(
  {
    name: 'appAssistanceFlow',
    inputSchema: AppAssistanceInputSchema,
    outputSchema: AppAssistanceOutputSchema,
  },
  async input => {
    const {text} = await appAssistancePrompt(input);
    return text!;
  }
);
