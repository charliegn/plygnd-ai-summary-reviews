import { OpenAI } from 'openai/index.js';
import { type Review } from '../generated/prisma';
import { reviewRepository } from '../respositories/review.repository';

export const reviewService = {
   async getReviews(productId: number): Promise<Review[]> {
      return reviewRepository.getReviews(productId);
   },

   async summarizeReviews(productId: number): Promise<string> {
      const reviews = await reviewRepository.getReviews(productId, 10);
      const joinedReviews = reviews.map((r) => r.content).join('\n\n');
      const prompt = `
         Summarize the following customer reviews into a short paragraph
         highlighting key themes, both positive and negative:

         ${joinedReviews}
      `;

      const response = await client.responses.create({
         model: 'gpt-5.1',
         input: prompt,
         max_output_tokens: 500,
      });

      return response.output_text;
   },
};

const client = new OpenAI({
   apiKey: process.env.OPENAI_API_KEY,
});
