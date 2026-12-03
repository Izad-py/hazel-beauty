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

  try {
    const response = await fetch('https://sender.net', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        from: { email: senderEmail, name: 'Hazel Nail & Beauty' },
        to: [{ email: toEmail, name: toName || 'Valued Guest' }],
        subject,
        html: htmlContent,
      }),
    });

    const rawText = await response.text();
    if (!response.ok) {
      return res.status(response.status).json({ error: rawText.slice(0, 300) });
    }
    return res.status(200).json({ success: true, response: rawText });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
