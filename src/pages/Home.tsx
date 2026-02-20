import Header from '@/components/Header';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1a2332' }}>
      <Header />
      <div style={{ padding: '40px', color: '#fff' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>Welcome to Velos</h1>
        <p style={{ fontSize: '16px', color: '#a0aec0' }}>
          Select a menu item from the navigation above to get started.
        </p>
      </div>
    </div>
  );
}
