import rateLimit from 'express-rate-limit';

export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests from this IP address. Please try again after 15 minutes.'
  }
});

export const conversionRateLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 30, // Limit conversion triggers to 30 per 10 minutes
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Conversion rate limit reached. Please wait a few minutes before converting more videos.'
  }
});
