import Header from '@/components/Header';

interface PageProps {
  title: string;
}

export default function GenericPage({ title }: PageProps) {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1a2332' }}>
      <Header />
      <div style={{ padding: '40px', color: '#fff' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>{title}</h1>
        <p style={{ fontSize: '16px', color: '#a0aec0' }}>
          This is the {title} page. Content will be added here.
        </p>
      </div>
    </div>
  );
}

// Export individual pages
export const Dashboard = () => <GenericPage title="Dashboard" />;
export const Notifications = () => <GenericPage title="Notifications" />;
export const Templates = () => <GenericPage title="Templates" />;
export const Workflow = () => <GenericPage title="Workflow" />;
export const BusinessRules = () => <GenericPage title="Business Rules" />;
export const Registry = () => <GenericPage title="Registry" />;
export const AnotherApp = () => <GenericPage title="Another App" />;
export const Runtime = () => <GenericPage title="Runtime" />;
export const Monitoring = () => <GenericPage title="Monitoring" />;
export const Metrics = () => <GenericPage title="Metrics" />;
export const KPIs = () => <GenericPage title="KPIs" />;
export const GlobalSettings = () => <GenericPage title="Global Settings" />;
export const ExecutionSettings = () => <GenericPage title="Execution Settings" />;
export const Event = () => <GenericPage title="Event" />;
export const Configuration = () => <GenericPage title="Configuration" />;
export const SecuritySettings = () => <GenericPage title="Security Settings" />;
export const NotificationSettings = () => <GenericPage title="Notification Settings" />;
export const Users = () => <GenericPage title="Users" />;
export const Tenants = () => <GenericPage title="Tenants" />;
export const Partners = () => <GenericPage title="Partners" />;
export const Documentation = () => <GenericPage title="Documentation" />;
export const Support = () => <GenericPage title="Support" />;
export const About = () => <GenericPage title="About" />;
