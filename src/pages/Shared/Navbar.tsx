import {Link} from 'react-router';
import {logout} from '@/redux/features/auth/authSlice';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {Button} from '@/components/ui/button';
import {Avatar, AvatarFallback, AvatarImage} from '@/components/ui/avatar';
import {LogOut, User, Settings, KeyRound} from 'lucide-react';
import {toast} from 'sonner';
import {useAppDispatch, useAppSelector} from '@/redux/hooks';

const Navbar = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully..!');
  };

  return (
    <nav className="sticky top-0 z-50 w-full  py-10">
      <div className="max-w-5xl mx-auto bg-primary/20 border-b backdrop-blur-md rounded-full shadow-sm  flex items-center justify-between px-10 py-3">
        {/* Brand */}
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-primary cursor-pointer">
          Authentication
        </Link>

        {/* User Profile */}
        <div className="flex items-center gap-3">
          {!user ? (
            <Link to="/login">
              <Button size="sm" className="font-semibold">
                Login
              </Button>
            </Link>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-2 cursor-pointer select-none">
                  <Avatar className="h-14 w-14 border-2 border-blue-400">
                    <AvatarImage
                      src={`https://ui-avatars.com`}
                      alt={user?.email}
                    />
                    <AvatarFallback>
                      {user?.email?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-48 mt-2">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuLabel>
                  <p className="text-[10px]">{user?.email}</p>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                  <Link
                    to="/my-profile"
                    className="flex items-center gap-2 cursor-pointer">
                    <User className="w-4 h-4" /> Profile
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <Link to="/" className="flex items-center gap-2">
                    <Settings className="w-4 h-4" /> Settings
                  </Link>
                </DropdownMenuItem>

                {/* 🟡 New Change Password Option */}
                <DropdownMenuItem asChild>
                  <Link
                    to="/change-password"
                    className="flex items-center gap-2 cursor-pointer">
                    <KeyRound className="w-4 h-4" /> Change Password
                  </Link>
                </DropdownMenuItem>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-600 cursor-pointer">
                  <LogOut className="w-4 h-4" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
