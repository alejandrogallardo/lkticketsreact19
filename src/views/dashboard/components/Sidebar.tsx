import { Link } from "react-router-dom";
import { useAuthStore } from "../../auth/store/auth.store";

type SidebarProps = {
  isOpen: boolean;
  collapsed: boolean; 
  onToggle: () => void; 
  onCollapse: () => void;
}

interface MenuItem {
  icon: string;
  label: string;
  href: string;
}

export default function Sidebar({ isOpen, collapsed, onToggle, onCollapse }: SidebarProps) {
  const { user } = useAuthStore();
  const menuItems: MenuItem[] = [
    { icon: '🏠', label: 'Dashboard', href: '/dashboard' },
    { icon: '👥', label: 'Users', href: '/users' },
    { icon: '📊', label: 'Analytics', href: '#' },
    { icon: '📦', label: 'Products', href: '#' },
    { icon: '⚙️', label: 'Settings', href: '#' },
  ];

  return (
    <>
      {/* Overlay para móvil */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/70 z-20 lg:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-30
        lg:static lg:inset-0
        transform transition-all duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${collapsed ? 'w-20' : 'w-64'}
        bg-gray-800 text-white
        flex flex-col
      `}>
        
        {/* Logo y botón de colapsar */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          {!collapsed && (
            <h1 className="text-xl font-bold">LKTICKETS</h1>
          )}
          <button
            onClick={onCollapse}
            className="p-2 rounded-lg hover:bg-gray-700 transition-colors"
            title={collapsed ? 'Expandir' : 'Colapsar'}
          >
            {collapsed ? <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
              : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
            }
          </button>
        </div>
        
        {/* Menú de navegación */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item, index) => (
              <li key={index}>
                <Link to={item.href}
                  className="flex items-center p-3 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  <span className="text-xl">{item.icon}</span>
                  {!collapsed && (
                    <span className="ml-3">{item.label}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        
        {/* Información del usuario (solo visible cuando no está colapsado) */}
        {!collapsed && (
          <div className="p-4 border-t border-gray-700">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                <span className="text-sm">👤</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium">{user?.name} {user?.surname}</p>
                <p className="text-xs text-gray-400">{user?.email}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
