import Navbar from '@/pages/Shared/Navbar';
import {Outlet} from 'react-router';

const RootLayout = () => {
  return (
    <div className="text-center max-w-7xl mx-auto">
      {/* Navbar */}
      <Navbar />

      {/* // Dynamic page load here */}
      <Outlet />
    </div>
  );
};

export default RootLayout;
