import { Request, Response } from 'express';
import { stripe, PLANS } from '../utils/stripe';
import { PrismaClient } from '@prisma/client';
import { logger } from '../utils/logger';

const prisma = new PrismaClient();

export const createCheckoutSession = async (req: any, res: Response) => {
    const { planId } = req.body;
    const userId = req.userId;

    try {
        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) return res.status(404).json({ message: 'User not found' });

        const plan = PLANS[planId as keyof typeof PLANS];
        if (!plan || !plan.priceId) {
            return res.status(400).json({ message: 'Invalid plan selected' });
        }

        const session = await stripe.checkout.sessions.create({
            customer_email: user.email,
            payment_method_types: ['card'],
            line_items: [{
                price: plan.priceId,
                quantity: 1,
            }],
            mode: 'subscription',
            success_url: `${process.env.CLIENT_URL || 'http://localhost:3000'}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_URL || 'http://localhost:3000'}/pricing`,
            metadata: {
                userId: user.id,
                planId: planId
            }
        });

        res.json({ sessionId: session.id, url: session.url });
    } catch (error) {
        logger.error('Stripe Session Creation Failed:', error);
        res.status(500).json({ message: 'Failed to initialize billing session' });
    }
};

export const handleWebhook = async (req: Request, res: Response) => {
    const sig = req.headers['stripe-signature'];

    let event;

    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            sig!,
            process.env.STRIPE_WEBHOOK_SECRET!
        );
    } catch (err: any) {
        logger.error(`Webhook Signature Error: ${err.message}`);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object as any;
        const { userId, planId } = session.metadata;

        await prisma.user.update({
            where: { id: userId },
            data: {
                plan: planId,
                stripeCustomerId: session.customer as string
            }
        });

        await prisma.subscription.create({
            data: {
                userId: userId,
                plan: planId,
                status: 'active',
                stripeSubscriptionId: session.subscription as string
            }
        });

        logger.info(`Subscription activated for user ${userId} [Plan: ${planId}]`);
    }

    res.json({ received: true });
};
