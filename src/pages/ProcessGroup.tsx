import Header from '@/components/Header';
import Index from './Index';

export default function ProcessGroup() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Header />
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <Index />
      </div>
    </div>
  );
}
