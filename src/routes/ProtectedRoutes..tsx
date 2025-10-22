import {useAppSelector} from '@/redux/hooks';
import type {ReactNode} from 'react';
import {Navigate} from 'react-router';

interface IProtectedRoutesProps {
  children: ReactNode;
}

const ProtectedRoutes = ({children}: IProtectedRoutesProps) => {
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);
  // const tokenFromLocalStorage = localStorage.getItem('token'); // for extra security

  if (!token || !user) {
    return <Navigate to={'/login'} replace />;
  }

  return children;
};

export default ProtectedRoutes;
