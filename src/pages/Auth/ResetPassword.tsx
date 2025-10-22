import {useState} from 'react';
import {useForm} from 'react-hook-form';
import {zodResolver} from '@hookform/resolvers/zod';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardContent,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {Mail, Lock, Eye, EyeOff} from 'lucide-react';
import {toast} from 'sonner';
import {Spinner} from '@/components/ui/spinner';
import {useResetPasswordMutation} from '@/redux/features/auth/authApi';
import type {TError} from '@/types';
import {useNavigate, useSearchParams} from 'react-router';
import {resetPasswordSchema} from '@/schema';
import type z from 'zod';
import {verifyToken} from '@/utils/verifyToken';
import {logout, setUser} from '@/redux/features/auth/authSlice';
import {useAppDispatch} from '@/redux/hooks';

type TResetPassword = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [resetPassword] = useResetPasswordMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<TResetPassword>({resolver: zodResolver(resetPasswordSchema)});

  const onSubmit = async (values: TResetPassword) => {
    const toastId = toast.loading('Resetting your password...');
    setLoading(true);

    try {
      const userInfo = verifyToken(token as string);
      // console.log(userInfo);
      dispatch(setUser({userInfo, token: token}));

      const result = await resetPassword(values).unwrap();
      if (result?.success) toast.success(result?.message, {id: toastId});

      dispatch(logout());
      navigate('/password-updated');
      //
    } catch (error: unknown) {
      setLoading(false);
      const err = error as TError;
      const errorMessage = err?.data?.message || 'Something went wrong';
      toast.error(errorMessage, {id: toastId});
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex justify-center items-center min-h-screen bg-muted/20">
      <Card className="w-full max-w-md shadow-lg rounded-xl py-10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">
            Reset Password
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your email and new password to reset your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email */}
            <div>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                icon={<Mail className="w-4 h-4 text-muted-foreground" />}
                {...register('email')}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* New Password */}
            <div className="relative">
              <Input
                id="newPassword"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter new password"
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                {...register('newPassword')}
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-muted-foreground cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
              {errors.newPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirm ? 'text' : 'password'}
                placeholder="Confirm new password"
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                {...register('confirmPassword')}
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-muted-foreground cursor-pointer"
                onClick={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? <EyeOff /> : <Eye />}
              </button>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              disabled={loading}
              type="submit"
              className="w-full h-10 font-semibold text-base rounded-lg hover:scale-102 transition-all duration-300">
              {loading && <Spinner />} Reset Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResetPassword;
