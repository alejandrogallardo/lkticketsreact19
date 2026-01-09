import { Navigate, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useAuthStore } from "../views/auth/store/auth.store";

export default function AuthLayout() {
    const { authStatus } = useAuthStore();

  if(authStatus === 'authenticated') {
    return <Navigate to='/dashboard' />
  }

  return (
    <>
        <div className="bg-gray-900 min-h-screen">
            <div className="py-10 lg:py-20 mx-auto w-full sm:w-[400px] md:w-[450px] lg:w-[500px] px-4 sm:px-6 md:px-8">
                {/* <Logo/> */}
                <div className="mt-10">
                    <Outlet/>
                </div>
            </div>
        </div>
        <ToastContainer
            pauseOnHover={false}
            pauseOnFocusLoss={false}
        />
    </>
  )
}
