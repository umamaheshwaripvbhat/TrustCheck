import https from 'https';
import crypto from 'crypto';

export const checkSSL = async (url: string): Promise<boolean> => {
    return new Promise((resolve) => {
        try {
            const hostname = new URL(url).hostname;
            const req = https.request(
                {
                    hostname,
                    port: 443,
                    method: 'GET',
                    agent: false,
                    rejectUnauthorized: true, // This will fail if SSL is invalid
                },
                (res) => {
                    resolve(true); // If we get here, SSL is likely valid
                }
            );

            req.on('error', (e) => {
                resolve(false); // Connection failed or SSL cert invalid
            });

            req.end();
        } catch (error) {
            resolve(false);
        }
    });
};
