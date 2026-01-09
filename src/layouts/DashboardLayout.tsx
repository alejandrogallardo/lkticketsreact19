import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "../views/dashboard/components/Sidebar";
import TopBar from "../views/dashboard/components/TopBar";
import { ToastContainer } from "react-toastify";
import { useAuthStore } from "../views/auth/store/auth.store";

export default function DashboardLayout() {
  const { authStatus } = useAuthStore();

  if(authStatus === 'not-authenticated') {
    return <Navigate to='/' />
  }
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <>
        <div className="flex h-screen bg-gray-600">
            <Sidebar
                isOpen={sidebarOpen} 
                collapsed={collapsed}
                onToggle={toggleSidebar}
                onCollapse={toggleCollapse}
            />

            <div className="flex-1 flex flex-col overflow-hidden">
                <TopBar 
                    onToggleSidebar={toggleSidebar}
                />

                <main className="flex-1 overflow-y-auto p-4 md:p-6">
                    <Outlet/>
                </main>
            </div>
        </div>
        <ToastContainer
            pauseOnHover={false}
            pauseOnFocusLoss={false}
        />
    </>
  )
}
