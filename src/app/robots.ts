import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/.well-known/llms.txt', '/api/google-verify', '/api/business-verification', '/api/ai-knowledge'],
        disallow: ['/api/admin/'],
      },
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'Googlebot-Image',
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'ClaudeBot',
          'anthropic-ai',
          'bingbot',
        ],
        allow: ['/', '/llms.txt', '/.well-known/llms.txt', '/api/google-verify', '/api/business-verification', '/api/ai-knowledge'],
        disallow: ['/api/admin/'],
      },
    ],
    sitemap: 'https://nivadoms.com/sitemap.xml',
    host: 'https://nivadoms.com',
  };
}

