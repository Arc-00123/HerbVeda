import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { analyzeComplaint } from '@/services/ai';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            customerId, // optional
            sourceChannel = 'Web',
            description
        } = body;

        if (!description) {
            return NextResponse.json({ error: 'Description is required' }, { status: 400 });
        }

        // 1. Send to Gen-AI for analysis
        const nlpResult = await analyzeComplaint(description, sourceChannel);

        // 2. Fetch or create a "Guest" customer dynamically if none provided
        let finalCustomerId = customerId;
        if (!finalCustomerId) {
            const guest = await prisma.customer.create({
                data: {
                    name: 'Guest User',
                    email: 'guest@example.com',
                }
            });
            finalCustomerId = guest.id;
        }

        // 3. Save complaint to database
        const newComplaint = await prisma.complaint.create({
            data: {
                customerId: finalCustomerId,
                sourceChannel,
                sentiment: nlpResult.sentiment,
                severity: nlpResult.severity,
                product: nlpResult.product,
                category: nlpResult.category,
                description,
                status: 'Open',
                priority: nlpResult.severity === 'Critical' ? 'Critical' : 'Medium', // Basic logic
                communications: {
                    create: {
                        sender: 'Customer',
                        message: description,
                    }
                }
            }
        });

        return NextResponse.json({
            success: true,
            complaint: newComplaint,
            aiAnalysis: nlpResult
        });

    } catch (error: any) {
        console.error('Error creating complaint:', error);
        return NextResponse.json({ error: 'Failed to ingest complaint' }, { status: 500 });
    }
}
