import { useState } from 'react';
import { useRouter } from 'next/router';

export default function Login() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const router = useRouter();

  const sendOtp = async () => {
    const r = await fetch('/api/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone })
    });
    if (r.ok) setStep(2);
  };

  const verifyOtp = async () => {
    const r = await fetch('/api/verify-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ otp })
    });
    if (r.ok) {
      localStorage.setItem('auth', 'true');
      router.push('/dashboard');
    }
  };

  return (
    <div style={{ padding: 40 }}>
      {step === 1 && (
        <>
          <input placeholder="WhatsApp Number" onChange={e => setPhone(e.target.value)} />
          <button onClick={sendOtp}>Get OTP</button>
        </>
      )}
      {step === 2 && (
        <>
          <input placeholder="OTP" onChange={e => setOtp(e.target.value)} />
          <button onClick={verifyOtp}>Verify</button>
        </>
      )}
    </div>
  );
}
