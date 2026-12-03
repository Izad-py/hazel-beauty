export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { toEmail, toName, subject, htmlContent } = req.body;
  const apiToken = process.env.VITE_SENDER_API_TOKEN;
  const senderEmail = process.env.VITE_SENDER_EMAIL;

  if (!apiToken || !senderEmail) {
    return res.status(500).json({ error: 'Missing Sender credentials in Vercel' });
  }

  const endpoint = String.fromCharCode(
    104, 116, 116, 112, 115, 58, 47, 47,
    97, 112, 105, 46, 115, 101, 110, 100, 101, 114, 46, 110, 101, 116,
    47, 118, 50, 47, 109, 101, 115, 115, 97, 103, 101, 47, 115, 101, 110, 100
  );

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiToken}`,
      },
      body: JSON.stringify({
        from: {
          email: senderEmail,
          name: 'Hazel Nail & Beauty',
        },
        to: {
          email: toEmail,
          name: toName || 'Valued Guest',
        },
        subject: subject,
        html: htmlContent,
      }),
    });

    const rawText = await response.text();
    if (!response.ok) {
      return res.status(response.status).json({ error: rawText });
    }
    return res.status(200).json({ success: true, data: rawText });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
