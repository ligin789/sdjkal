import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const menuStructure = [
  {
    label: 'Home',
    submenu: ['Home', 'Dashboard', 'Notifications']
  },
  {
    label: 'Designer',
    submenu: ['Process Group', 'Templates', 'Workflow', 'Business Rules', 'Registry']
  },
  {
    label: 'Project Group',
    submenu: ['Another App']
  },
  {
    label: 'Kernel',
    submenu: ['Runtime', 'Monitoring']
  },
  {
    label: 'Performance',
    submenu: ['Metrics', 'KPIs']
  },
  {
    label: 'Configuration',
    submenu: [
      'Global Settings',
      'Execution Settings',
      'Event',
      'Configuration',
      'Security Settings',
      'Notification Settings'
    ]
  },
  {
    label: 'Administration',
    submenu: ['Users', 'Tenants', 'Partners']
  },
  {
    label: 'Help',
    submenu: ['Documentation', 'Support', 'About']
  }
];

const toKebabCase = (str: string) => str.toLowerCase().replace(/\s+/g, '-');

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const location = useLocation();

  return (
    <header style={{ backgroundColor: '#2c3e5f', color: '#fff', padding: '0 20px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '20px', fontWeight: 'bold' }}>Velos</span>
      </div>
      
      <nav style={{ display: 'flex', gap: '5px', flex: 1, justifyContent: 'center' }}>
        {menuStructure.map((menu) => (
          <div
            key={menu.label}
            style={{ position: 'relative' }}
            onMouseEnter={() => setActiveMenu(menu.label)}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              style={{
                padding: '8px 16px',
                backgroundColor: activeMenu === menu.label ? '#3d5170' : 'transparent',
                border: 'none',
                color: '#fff',
                cursor: 'pointer',
                borderRadius: '4px',
                fontSize: '14px'
              }}
            >
              {menu.label}
            </button>
            
            {activeMenu === menu.label && (
              <div
                onMouseEnter={() => setActiveMenu(menu.label)}
                onMouseLeave={() => setActiveMenu(null)}
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  backgroundColor: '#3d5170',
                  minWidth: '180px',
                  boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
                  borderRadius: '4px',
                  marginTop: '4px',
                  zIndex: 1000
                }}
              >
                {menu.submenu.map((item) => {
                  const path = `/${toKebabCase(menu.label)}/${toKebabCase(item)}`;
                  const isActive = location.pathname === path;
                  
                  return (
                    <Link
                      key={item}
                      to={path}
                      style={{
                        display: 'block',
                        padding: '10px 16px',
                        color: '#fff',
                        textDecoration: 'none',
                        fontSize: '14px',
                        backgroundColor: isActive ? '#4a6080' : 'transparent',
                        borderLeft: isActive ? '3px solid #5dd3b3' : '3px solid transparent'
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.backgroundColor = '#4a6080';
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                      }}
                    >
                      {item}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '14px', fontWeight: '500' }}>Gilbert Dawson</div>
          <div style={{ fontSize: '12px', opacity: 0.8 }}>Duty Manager</div>
        </div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#5dd3b3', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#2c3e5f' }}>
          GD
        </div>
      </div>
    </header>
  );
}
