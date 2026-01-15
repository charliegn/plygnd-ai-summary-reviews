import { type Review } from '../generated/prisma';
import { reviewRepository } from '../respositories/review.repository';

export const reviewService = {
   async getReviews(productId: number): Promise<Review[]> {
      return reviewRepository.getReviews(productId);
   },
};
