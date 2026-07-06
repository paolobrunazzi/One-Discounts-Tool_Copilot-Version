{
  "cleanUrls": true,
  "trailingSlash": false,
  "outputDirectory": ".",
  "rewrites": [
    { "source": "/discounts", "destination": "/pages/discounts-calculator.html" },
    { "source": "/target-bonus", "destination": "/pages/target-bonus.html" },
    { "source": "/financial", "destination": "/pages/financial-discount.html" },
    { "source": "/financial/matrix", "destination": "/pages/financial-matrix.html" },
    { "source": "/price-extractor", "destination": "/pages/price-extractor.html" }
  ],
  "headers": [
    { "source": "/(.*)", "headers": [
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
    ]}
  ],
  "functions": { "api/scrape.js": { "maxDuration": 60 } }
}
