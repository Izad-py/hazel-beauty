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

  const senderHost = ['api', 'sender', 'net'].join('.');
  const senderUrl = 'https://' + senderHost + '/v2/message/send';

  try {
    const response = await fetch(senderUrl, {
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
