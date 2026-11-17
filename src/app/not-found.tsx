import Link from 'next/link';

export default function NotFound() {
  return (
    <main style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24, textAlign: 'center' }}>
      <img src="/images/logos/austplan-logo.png" alt="Austplan Group" style={{ height: 70 }} />
      <h1 style={{ fontFamily: 'var(--font-montserrat), sans-serif', color: '#2C4C6B', fontSize: 32 }}>Page not found</h1>
      <p>The page you were looking for doesn&apos;t exist or has moved.</p>
      <Link href="/" style={{ background: '#2C4C6B', color: '#fff', padding: '14px 28px', borderRadius: 4, fontWeight: 700, textDecoration: 'none' }}>
        Back to Walker&apos;s Landing
      </Link>
    </main>
  );
}
