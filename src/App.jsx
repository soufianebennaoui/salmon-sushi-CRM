import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import AdminDatabase from './components/AdminDatabase';
import Customers from './components/Customers';
import Settings from './components/Settings';
import Login from './components/Login';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('dark');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  
  const handleLogin = (username) => {
    setIsAuthenticated(true);
  };
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };
  
  // Shared Database State
  const [inventoryData, setInventoryData] = useState([
    { name: 'Fresh Salmon (kg)', stock: 4.5, min: 10, cost: 280, status: 'critical' },
    { name: 'Sushi Rice (kg)', stock: 45, min: 25, cost: 25, status: 'good' },
    { name: 'Nori Sheets (pk)', stock: 12, min: 15, cost: 45, status: 'warning' },
    { name: 'Avocado (kg)', stock: 3.2, min: 8, cost: 35, status: 'critical' },
    { name: 'Soya Sauce (L)', stock: 18, min: 10, cost: 40, status: 'good' },
    { name: 'Crevettes (kg)', stock: 14, min: 10, cost: 120, status: 'good' },
  ]);

  const [ordersData, setOrdersData] = useState([
    { id: '#1042', customer: 'Youssef B.', items: '2x Crunchy Salmon, 1x Miso', total: '240 Dh', status: 'ready', platform: 'Glovo', time: '2 mins ago', location: 'Maarif' },
    { id: '#1043', customer: 'Amina S.', items: 'Sushi Platter (32p)', total: '450 Dh', status: 'prep', platform: 'Direct', time: '5 mins ago', location: 'Dine-in (Table 4)' },
    { id: '#1044', customer: 'Mehdi N.', items: '1x Poke Bowl, 2x Nems', total: '180 Dh', status: 'prep', platform: 'Jumia', time: '8 mins ago', location: 'Gauthier' },
    { id: '#1045', customer: 'Sara K.', items: 'Wok Poulet, 1x Ramune', total: '120 Dh', status: 'new', platform: 'Glovo', time: 'Just now', location: 'Bourgogne' },
    { id: '#1046', customer: 'Tariq A.', items: 'Salmon Tartare, 4x Sashimi', total: '210 Dh', status: 'delivering', platform: 'Direct', time: '15 mins ago', location: 'Anfa' },
  ]);

  const [customersData, setCustomersData] = useState([
    { id: 'CUST-001', name: 'Youssef B.', phone: '06 12 34 56 78', totalOrders: 12, totalSpent: '2,840 Dh', status: 'VIP', lastOrder: '2 days ago' },
    { id: 'CUST-002', name: 'Amina S.', phone: '06 98 76 54 32', totalOrders: 4, totalSpent: '950 Dh', status: 'Regular', lastOrder: '1 week ago' },
    { id: 'CUST-003', name: 'Mehdi N.', phone: '06 11 22 33 44', totalOrders: 1, totalSpent: '180 Dh', status: 'New', lastOrder: 'Today' },
    { id: 'CUST-004', name: 'Sara K.', phone: '06 55 44 33 22', totalOrders: 28, totalSpent: '5,200 Dh', status: 'VIP', lastOrder: 'Today' },
    { id: 'CUST-005', name: 'Tariq A.', phone: '06 77 88 99 00', totalOrders: 8, totalSpent: '1,680 Dh', status: 'Regular', lastOrder: '3 days ago' },
  ]);

  const [usersData, setUsersData] = useState([
    { id: 'USR-001', name: 'Admin User', email: 'admin@salmonsushicrm.com', role: 'Admin', status: 'Active', lastLogin: 'Just now' },
    { id: 'USR-002', name: 'Manager Bob', email: 'bob@salmonsushicrm.com', role: 'Manager', status: 'Active', lastLogin: '2 hours ago' },
    { id: 'USR-003', name: 'Chef Alice', email: 'alice@salmonsushicrm.com', role: 'Staff', status: 'Inactive', lastLogin: '2 days ago' },
  ]);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard ordersData={ordersData} customersData={customersData} />;
      case 'orders':
        return <OrderManagement ordersData={ordersData} />;
      case 'customers':
        return <Customers customersData={customersData} />;
      case 'inventory':
        return <Inventory inventoryData={inventoryData} />;
      case 'admin':
        return (
          <AdminDatabase 
            inventoryData={inventoryData} 
            setInventoryData={setInventoryData} 
            ordersData={ordersData}
            setOrdersData={setOrdersData}
            customersData={customersData}
            setCustomersData={setCustomersData}
          />
        );
      case 'settings':
        return <Settings usersData={usersData} setUsersData={setUsersData} />;
      default:
        return <Dashboard ordersData={ordersData} customersData={customersData} />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`${theme} font-sans`}>
      <div className="flex h-screen bg-gray-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 overflow-hidden transition-colors duration-200">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          <Header
            theme={theme}
            toggleTheme={toggleTheme}
            onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 dark:bg-zinc-950 p-6 transition-colors duration-200">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
