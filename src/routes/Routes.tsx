import {createBrowserRouter} from 'react-router';
import RootLayout from '../layout/RootLayout';
import Home from '../pages/Home';
import Login from '@/pages/Auth/Login';
import Register from '@/pages/Auth/Register';
import ActivateAccount from '@/pages/Auth/ActivateAccount';
import AccountCreated from '@/pages/Auth/AccountCreated';
import ProtectedRoutes from './ProtectedRoutes.';
import ChangePassword from '@/pages/Auth/ChangePassword';
import ForgotPassword from '@/pages/Auth/ForgotPassword';
import ResetPassword from '@/pages/Auth/ResetPassword';
import PasswordUpdated from '@/pages/Auth/PasswordUpdated';
import MyProfile from '@/pages/User/MyProfile';
import ErrorPage from '@/pages/ErrorPage';

export const router = createBrowserRouter([
  {
    path: '/',
    errorElement: <ErrorPage />,
    element: (
      <ProtectedRoutes>
        <RootLayout />
      </ProtectedRoutes>
    ),
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'my-profile',
        Component: MyProfile,
      },
    ],
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/activate-account',
    Component: ActivateAccount,
  },
  {
    path: '/account-created',
    Component: AccountCreated,
  },
  {
    path: '/change-password',
    Component: ChangePassword,
  },
  {
    path: '/forgot-password',
    Component: ForgotPassword,
  },
  {
    path: '/reset-password',
    Component: ResetPassword,
  },
  {
    path: '/password-updated',
    Component: PasswordUpdated,
  },
]);
