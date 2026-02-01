import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    if (localStorage.getItem('auth') !== 'true') {
      router.push('/login');
    }
  }, []);

  return <h1>Private Dashboard</h1>;
}
