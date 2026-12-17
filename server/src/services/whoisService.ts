export interface WhoisData {
    creationDate: Date;
    expirationDate?: Date;
    daysOld: number;
}

export const getWhoisData = async (url: string): Promise<WhoisData> => {
    // In a real app, you'd use an API like whoisxmlapi.com
    // For the MVP demo, we'll simulate it with a random age
    // unless we can find a reliable way to get it without a key.

    // NOTE: To make it realistic for testing, we can return a "safe" age for common domains
    const hostname = new URL(url).hostname;

    const knownSafeDomains = ['google.com', 'github.com', 'amazon.com', 'microsoft.com', 'apple.com', 'vercel.app', 'nextjs.org'];

    if (knownSafeDomains.some(d => hostname.endsWith(d))) {
        return {
            creationDate: new Date('2000-01-01'),
            daysOld: Math.floor((Date.now() - new Date('2000-01-01').getTime()) / (1000 * 60 * 60 * 24))
        };
    }

    // Realistic random logic for demo:
    // Most new suspicious sites are 1-30 days old.
    // We'll use a pseudo-random approach based on the hostname length to keep it consistent for the same URL.
    const seed = hostname.length;
    const simulatedDaysOld = (seed * 1337) % 1000;

    return {
        creationDate: new Date(Date.now() - simulatedDaysOld * 24 * 60 * 60 * 1000),
        daysOld: simulatedDaysOld
    };
};
