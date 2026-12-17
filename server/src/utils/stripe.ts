import Stripe from 'stripe';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.STRIPE_SECRET_KEY) {
    console.warn('STRIPE_SECRET_KEY is not defined in environment variables. Billing protocols deactivated.');
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder', {
    apiVersion: '2025-01-27.acacia' as any,
});

interface Plan {
    id: string;
    scansLimit: number;
    watchlistLimit: number;
    priceId?: string;
}

export const PLANS: Record<string, Plan> = {
    FREE: {
        id: 'free',
        scansLimit: 20,
        watchlistLimit: 3,
    },
    PRO: {
        id: 'pro',
        scansLimit: Infinity,
        watchlistLimit: Infinity,
        priceId: process.env.STRIPE_PRO_PRICE_ID,
    },
    BUSINESS: {
        id: 'business',
        scansLimit: Infinity,
        watchlistLimit: Infinity,
        priceId: process.env.STRIPE_BUSINESS_PRICE_ID,
    }
};
