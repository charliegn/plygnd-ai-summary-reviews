import type { Request, Response } from 'express';
import { reviewService } from '../services/review.service';
import { productRepository } from '../respositories/product.repository';
import { reviewRepository } from '../respositories/review.repository';

// Public interface
export const reviewController = {
    async getReviews(req: Request, res: Response) {
        const productId = Number(req.params.id);

        // Validation – ensure productId is a valid number
        if (isNaN(productId)) {
            res.status(400).json({ error: 'Invalid product ID' });
            return;
        }

        // Validation – ensure the product exists
        const product = await productRepository.getProduct(productId);
        if (!product) {
            res.status(404).json({ error: 'Product not found' });
            return;
        }

        const reviews = await reviewRepository.getReviews(productId);
        const summary = await reviewRepository.getReviewSummary(productId);

        res.json({
            summary,
            reviews,
        });
    },

    async summarizeReviews(req: Request, res: Response) {
        const productId = Number(req.params.id);

        // Validation – ensure productId is a valid number
        if (isNaN(productId)) {
            res.status(400).json({ error: 'Invalid product ID' });
            return;
        }

        // Validation – ensure the product exists
        const product = await productRepository.getProduct(productId);
        if (!product) {
            res.status(400).json({ error: 'Invaild product' });
            return;
        }

        // Validation – ensure there are reviews to summarize
        const reviews = await reviewRepository.getReviews(productId, 1);
        if (reviews.length === 0) {
            res.status(400).json({
                error: 'There are no reviews to summarize',
            });
            return;
        }

        const summary = await reviewService.summarizeReviews(productId);

        res.json({ summary });
    },
};
