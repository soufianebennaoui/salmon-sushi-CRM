import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Moon, 
  Package, 
  Users, 
  TrendingUp,
  Settings,
  Database,
  X
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen = false, onClose }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders', label: 'Orders (All Channels)', icon: ShoppingBag },
    { id: 'inventory', label: 'Inventory', icon: Package },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'admin', label: 'Admin (Database)', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 md:hidden transition-opacity duration-200 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={onClose}
      />

      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800 flex flex-col transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:static md:translate-x-0 md:flex`}
      >
        <div className="p-6 flex items-center justify-between space-x-3 border-b border-gray-200 dark:border-zinc-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-salmon-500 flex items-center justify-center flex-shrink-0 overflow-hidden">
              <img src="/vite.svg" alt="Vite" className="w-10 h-10" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-salmon-500 to-gold-500 dark:from-salmon-400 dark:to-gold-400 bg-clip-text text-transparent">
                Salmon Sushi
              </h1>
              <p className="text-xs text-gray-500 dark:text-zinc-400">Casablanca HQ</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="md:hidden flex items-center justify-center p-2 bg-gray-100 dark:bg-zinc-800/50 text-gray-700 dark:text-zinc-300 rounded-lg hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors w-10 h-10"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          <div className="text-xs font-semibold text-gray-400 dark:text-zinc-500 uppercase tracking-wider mb-4 px-3">
            Menu
          </div>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onClose?.();
                }}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors duration-200 ${
                  isActive 
                    ? 'bg-salmon-50/80 dark:bg-salmon-500/10 text-salmon-600 dark:text-salmon-400' 
                    : 'text-gray-600 dark:text-zinc-400 hover:bg-gray-100 dark:hover:bg-zinc-800/50 hover:text-gray-900 dark:hover:text-zinc-200'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-salmon-500' : 'text-gray-400 dark:text-zinc-500'} />
                <span className="font-medium text-sm">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-zinc-800 space-y-3">
          <div className="bg-white dark:bg-zinc-900/80 backdrop-blur-md border border-gray-200 dark:border-zinc-800 rounded-xl p-4 flex items-center space-x-3 shadow-sm dark:shadow-none transition-colors duration-200">
            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-zinc-800 flex items-center justify-center border border-gray-200 dark:border-zinc-700">
              <span className="text-xs font-bold text-gray-600 dark:text-zinc-300">AM</span>
            </div>
            <div className="text-sm">
              <p className="font-medium text-gray-900 dark:text-zinc-200">Admin User</p>
              <p className="text-xs text-gray-500 dark:text-zinc-500">Sidi Maarouf</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
