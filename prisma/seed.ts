import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Create mock customer
    const customer = await prisma.customer.create({
        data: {
            name: 'Alice Smith',
            email: 'alice@example.com',
            phone: '+1-555-0101',
            lifetimeValue: 1250.50,
            complaints: {
                create: {
                    sourceChannel: 'Email',
                    status: 'Open',
                    priority: 'High',
                    severity: 'High',
                    sentiment: 'Negative',
                    product: 'Premium Hosting',
                    category: 'Billing',
                    description: 'I was double charged for my premium hosting renewal this month. I demand a refund immediately.',
                    communications: {
                        create: [
                            {
                                sender: 'Customer',
                                message: 'I was double charged for my premium hosting renewal this month. I demand a refund immediately.',
                            }
                        ]
                    }
                }
            }
        }
    });

    const customer2 = await prisma.customer.create({
        data: {
            name: 'John Doe',
            email: 'john@example.com',
            phone: '+1-555-0102',
            lifetimeValue: 300.20,
            complaints: {
                create: {
                    sourceChannel: 'Twitter',
                    status: 'Investigating',
                    priority: 'Critical',
                    severity: 'Critical',
                    sentiment: 'Negative',
                    product: 'API V2',
                    category: 'Technical',
                    description: 'The new API V2 is constantly timing out and throwing 500 errors. Our production systems are down!',
                    communications: {
                        create: [
                            {
                                sender: 'Customer',
                                message: '@YourCompany The new API V2 is constantly timing out and throwing 500 errors. Our production systems are down! #fail',
                            }
                        ]
                    }
                }
            }
        }
    });

    console.log('Seed data created.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
