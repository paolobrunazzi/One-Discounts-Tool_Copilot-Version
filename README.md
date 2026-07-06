{
  "name": "one-discounts-tool",
  "version": "1.0.0",
  "private": true,
  "description": "Internal decisional tool for Discounts, Target Bonus, Financial Discounts and Price Extraction.",
  "scripts": {
    "dev": "vercel dev",
    "serve": "python -m http.server 8010",
    "build": "echo 'Static site + serverless. Nothing to build.'"
  },
  "dependencies": {
    "cheerio": "^1.0.0",
    "exceljs": "^4.4.0",
    "undici": "^6.19.0"
  },
  "engines": { "node": ">=20" }
}
