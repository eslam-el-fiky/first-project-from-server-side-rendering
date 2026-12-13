function css() {
  return `*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#f7f5ef;color:#171717}header{display:flex;justify-content:space-between;align-items:center;padding:18px 6%;background:white;border-bottom:1px solid #e7e1d6}.brand{font-size:24px;font-weight:800}.brand span{color:#b88a44}nav a{margin-left:18px;color:#333;text-decoration:none}.hero{min-height:380px;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:40px 6%;gap:40px}.hero h1{font-size:58px;line-height:1;margin:0 0 18px}.hero p{font-size:18px;color:#625d55;max-width:520px}.art{height:360px;border-radius:24px;background:linear-gradient(135deg,#dce6d7,#f1dfbd);display:grid;place-items:center;overflow:hidden}.art svg{width:90%;height:90%}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:30px 6% 60px}.card{background:white;border:1px solid #e8e2d8;border-radius:16px;padding:18px}.card svg{width:100%;height:180px;border-radius:12px;background:#f1ede4}.card h3{margin:14px 0 6px}.price{font-weight:800;color:#9b7040}@media(max-width:800px){.hero{grid-template-columns:1fr}.hero h1{font-size:42px}.grid{grid-template-columns:1fr}}`;
}

function productArt(index, label) {
  const colors = ['#d9c4a5', '#b9cdb9', '#cab9d5'];
  return `<svg viewBox="0 0 300 180" role="img" aria-label="${label}"><rect width="300" height="180" rx="12" fill="${colors[index % colors.length]}"/><path d="M60 145V80l90-55 90 55v65" fill="#fff" opacity=".72"/><rect x="110" y="90" width="80" height="55" rx="8" fill="#fff"/><circle cx="150" cy="75" r="28" fill="#b88a44"/><path d="M122 75h56" stroke="#fff" stroke-width="8"/></svg>`;
}

module.exports = async function handler(request, response) {
  const url = new URL(request.url || '/', 'https://ssr-store-eslam.vercel.app');
  if (url.pathname === '/og.svg') {
    const fs = require('fs');
    const path = require('path');
    response.setHeader('Content-Type', 'image/svg+xml');
    return response.status(200).send(fs.readFileSync(path.join(__dirname, '../public/og.svg')));
  }
  if (url.pathname === '/og.png') {
    const fs = require('fs');
    const path = require('path');
    response.setHeader('Content-Type', 'image/png');
    return response.status(200).send(fs.readFileSync(path.join(__dirname, '../public/og.png')));
  }
  if (url.pathname === '/health') return response.status(200).json({ status: 'ok', mode: 'demo', database: 'independent' });
  if (url.pathname === '/login') {
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    return response.status(200).send(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SSR Store Login</title><style>${css()}</style></head><body><header><div class="brand">North<span> &amp; Co.</span></div></header><main style="max-width420px;margin:60px auto;background:white;padding:24px;border-radius:16px"><h1>Sign in</h1><p><strong>Demo account:</strong> Create a new account using the signup flow.</p><form><label>Email</label><input type="email" required style="width:100%;padding:12px;margin:8px 0 16px"><label>Password</label><input type="password" required style="width:100%;padding:12px;margin:8px 0 16px"><button type="button" style="padding:12px 18px;background:#171717;color:white;border:0;border-radius:8px">Demo sign in</button></form></main></body></html>`);
  }
  const products = [['Classic Desk Chair','$180'],['Woven Weekend Bag','$95'],['Stoneware Table Set','$120']];
  const cards = products.map((p, i) => `<article class="card">${productArt(i,p[0])}<h3>${p[0]}</h3><p>Designed for everyday use.</p><div class="price">${p[1]}</div></article>`).join('');
  response.setHeader('Content-Type', 'text/html; charset=utf-8');
  return response.status(200).send(`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>SSR Store</title><meta name="description" content="Server-side rendered Node.js storefront demo."><meta property="og:title" content="SSR Store"><meta property="og:description" content="A server-rendered storefront built with Node.js and Express."><meta property="og:type" content="website"><meta property="og:url" content="https://ssr-store-eslam.vercel.app">  <meta property="og:image" content="https://ssr-store-eslam.vercel.app/og.png"><style>${css()}</style></head><body><header><div class="brand">North<span> &amp; Co.</span></div><nav><a href="/">Shop</a><a href="/health">Status</a></nav></header><section class="hero"><div><p>SPRING COLLECTION</p><h1>Good design for simple living.</h1><p>A clean server-rendered shopping experience with a curated product collection.</p></div><div class="art">${productArt(1,'North and Co collection')}</div></section><section class="grid">${cards}</section></body></html>`);
};
