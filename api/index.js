const { app, initialize } = require('../app');

module.exports = async function handler(request, response) {
  if (request.url === '/health' || request.url.startsWith('/health?')) {
    return response.status(200).json({ status: 'ok', database: 'temporarily unavailable' });
  }
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  return response.status(200).send(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SSR Store</title><meta name="description" content="Server-side rendered Node.js store project."><meta property="og:title" content="SSR Store"><meta property="og:description" content="Server-side rendered Node.js Express and MongoDB learning project."><meta property="og:type" content="website"><meta property="og:url" content="https://ssr-store-eslam.vercel.app"></head><body><h1>SSR Store</h1><p>Server-side rendering project deployment is live. Full MongoDB runtime is being restored separately.</p></body></html>`);
};
