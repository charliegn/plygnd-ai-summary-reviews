import OpenAI from 'openai';

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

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
        const response = await client.responses.create({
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
};
