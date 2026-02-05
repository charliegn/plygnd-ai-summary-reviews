import OpenAI from 'openai';
import { InferenceClient } from '@huggingface/inference';
import summarizePrompt from './prompts/summarize-reviews.txt';
import { Ollama } from 'ollama';

const openAIClient = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const inferenceClient = new InferenceClient(process.env.HF_TOKEN);

const ollamaClient = new Ollama();

type GenerateTextOptions = {
    model?: string;
    prompt: string;
    instructions?: string;
    previousResponseId?: string;
    maxTokens?: number;
};

type GenerateTextResult = {
    id: string;
    text: string;
};

export const llmClient = {
    async generateText({
        model = 'gpt-5.1-mini',
        prompt,
        instructions,
        maxTokens = 250,
        previousResponseId,
    }: GenerateTextOptions): Promise<GenerateTextResult> {
        const response = await openAIClient.responses.create({
            model,
            input: prompt,
            instructions,
            max_output_tokens: maxTokens,
            previous_response_id: previousResponseId,
        });

        return {
            id: response.id,
            text: response.output_text,
        };
    },
    async summarizeReviews(reviews: string) {
        // const chatCompletion = await inferenceClient.chatCompletion({
        //     model: 'meta-llama/Llama-3.1-8B-Instruct:novita',
        //     messages: [
        //         {
        //             role: 'system',
        //             content: summarizePrompt,
        //         },
        //         {
        //             role: 'user',
        //             content: reviews,
        //         },
        //     ],
        // });

        // return chatCompletion.choices[0]?.message.content || '';

        const response = await ollamaClient.chat({
            model: 'tinyllama',
            messages: [
                {
                    role: 'system',
                    content: summarizePrompt,
                },
                {
                    role: 'user',
                    content: reviews,
                },
            ],
        });

        return response.message.content;
    },
};
