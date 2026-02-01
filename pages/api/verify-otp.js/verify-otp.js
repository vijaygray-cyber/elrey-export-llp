let storedOtp = null;
let otpExpiry = null;

export default async function handler(req, res) {
  const { phone } = req.body;

  const ADMIN_PHONE = '91XXXXXXXXXX'; // your WhatsApp number
  const API_KEY = 'YOUR_CALLMEBOT_KEY';

  if (phone !== ADMIN_PHONE) {
    return res.status(403).json({ error: 'Unauthorized' });
  }

  const otp = Math.floor(100000 + Math.random() * 900000);
  storedOtp = otp;
  otpExpiry = Date.now() + 2 * 60 * 1000;

  const msg = `Elrey Export LLP OTP: ${otp} (valid 2 min)`;

  await fetch(
    `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${encodeURIComponent(
      msg
    )}&apikey=${API_KEY}`
  );

  res.status(200).json({ success: true });
}

export { storedOtp, otpExpiry };
