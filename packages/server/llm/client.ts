import OpenAI from 'openai';
import { InferenceClient } from '@huggingface/inference';

const openAIClient = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const inferenceClient = new InferenceClient(process.env.HF_TOKEN);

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
    async summarize(text: string) {
        const output = await inferenceClient.summarization({
            model: 'facebook/bart-large-cnn',
            inputs: text,
            provider: 'hf-inference',
        });

        return output.summary_text;
    },
};
