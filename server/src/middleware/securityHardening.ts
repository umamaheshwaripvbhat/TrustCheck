import { Request, Response, NextFunction } from 'express';
import validator from 'validator';
import { logger } from '../utils/logger';

export const validateScanRequest = (req: Request, res: Response, next: NextFunction) => {
    let { url } = req.body;

    if (!url) {
        return res.status(400).json({ error: 'URL is required for forensic analysis.' });
    }

    // SSRF Prevention & Normalization
    if (!url.startsWith('http')) {
        url = 'https://' + url;
    }

    try {
        const parsed = new URL(url);

        // Prevent local/internal IP access (SSRF)
        const hostname = parsed.hostname.toLowerCase();
        const blacklist = ['localhost', '127.0.0.1', '0.0.0.0', '::1', '.local', '.internal'];

        if (blacklist.some(domain => hostname.includes(domain))) {
            logger.warn(`SSRF Attempt detected: ${hostname}`);
            return res.status(403).json({ error: 'Illegal intelligence target identified. Critical SSRF protocol activated.' });
        }

        if (!validator.isURL(url)) {
            return res.status(400).json({ error: 'Input does not meet URL structural protocols.' });
        }

        req.body.url = url;
        next();
    } catch (e) {
        return res.status(400).json({ error: 'URL decoding failure. Protocol aborted.' });
    }
};
