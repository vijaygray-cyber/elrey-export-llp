let visitorCount = 0;

export default async function handler(req, res) {
  const {
    type,
    name,
    product,
    quantity,
    page
  } = req.body;

  visitorCount++;

  const message =
    type === 'visit'
      ? `New Visitor on ${page}`
      : `Inquiry:\n${name}\n${product}\n${quantity}`;

  const whatsapp = ['91XXXXXXXXXX', '91YYYYYYYYYY'];
  const emails = ['email1@domain.com', 'email2@domain.com'];
  const API_KEY = 'YOUR_CALLMEBOT_KEY';

  for (let w of whatsapp) {
    await fetch(
      `https://api.callmebot.com/whatsapp.php?phone=${w}&text=${encodeURIComponent(
        message
      )}&apikey=${API_KEY}`
    );
  }

  res.status(200).json({ visitorCount });
}
