import { BrowserRouter, Route, Routes } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";
import LoginView from "./views/auth/LoginView";
import RegisterView from "./views/auth/RegisterView";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardView from "./views/dashboard/DashboardView";
import UsersView from "./views/users/UsersView";
import { RequireRole } from "./RequireRole";
import Unauthorized from "./views/404/Unauthorized";
import NotFound from "./views/404/NotFound";
import ForgotPasswordView from "./views/auth/ForgotPasswordView";
import UserProfile from "./views/users/UserProfile";
import NewPasswordView from "./views/auth/NewPasswordView";
import CreateTicket from "./views/tickets/CreateTicket";
import CreateTicketView from "./views/tickets/CreateTicketView";

export default function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path='/' element={<LoginView />} />
                    <Route path='/register/:token' element={<RegisterView />} />
                    <Route path='/auth/forgot-password' element={<ForgotPasswordView />} />
                    <Route path='/auth/new-password/:token' element={<NewPasswordView />} />
                    <Route path='/create-ticket' element={<CreateTicketView />} />
                </Route>

                <Route element={<DashboardLayout />}>
                    <Route path='/dashboard' element={<DashboardView />} />
                    <Route 
                        path='/users' 
                        element={
                            <RequireRole allowedRoles={['admin', 'supervisor']}>
                                <UsersView />
                            </RequireRole>
                        } 
                    />
                    <Route path='/profile' element={<UserProfile />} />
                    <Route path='/unauthorized' element={<Unauthorized />} />
                    <Route path='/new-create-ticket' element={<CreateTicket />} />
                </Route>

                <Route element={<AuthLayout />}>
                    <Route path='*' element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}