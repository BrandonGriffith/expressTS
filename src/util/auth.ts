import crypto from 'crypto';
import { getEnvVar } from './util.js';

const SECRET = getEnvVar('SECRET')

export const random = () => crypto.randomBytes(128).toString('base64');

export const authenticate = (salt: string, password: string) => {
    return crypto.createHmac(
        'sha256', [salt, password].join('/'))
        .update(SECRET).digest('hex');
};
