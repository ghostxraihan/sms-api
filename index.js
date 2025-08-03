const express = require('express');
const https = require('https');
const app = express();
const port = process.env.PORT || 3000;

// Store your token securely
const token = process.env.TOKEN || "33ebf2d591471c4d65866d19e708f957e8802ca9";
const remove_duplicate = true;

app.get('/send', (req, res) => {
  const { receiver, message } = req.query;

  if (!receiver || !message) {
    return res.status(400).json({ error: "Missing receiver or message" });
  }

  const encodedMessage = encodeURIComponent(message);
  const url = `https://sysadmin.muthobarta.com/api/v1/send-sms-get?token=${token}&receiver=${receiver}&message=${encodedMessage}&remove_duplicate=${remove_duplicate}`;

  https.get(url, (apiRes) => {
    let data = '';
    apiRes.on('data', chunk => data += chunk);
    apiRes.on('end', () => res.json({ result: data }));
  }).on('error', (err) => {
    res.status(500).json({ error: err.message });
  });
});

app.listen(port, () => {
  console.log(`SMS API running on http://localhost:${port}`);
});
