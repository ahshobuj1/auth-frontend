import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {Eye, EyeOff, Lock} from 'lucide-react';
import {useState} from 'react';
import {useForm, type FieldValues} from 'react-hook-form';
import {Spinner} from '@/components/ui/spinner';
import {toast} from 'sonner';
import {useChangePasswordMutation} from '@/redux/features/auth/authApi';
import type {TError} from '@/types';
import {useNavigate} from 'react-router';
import {useAppDispatch} from '@/redux/hooks';
import {logout} from '@/redux/features/auth/authSlice';

type TChangePassword = {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
};

const ChangePassword = () => {
  const [loading, setLoading] = useState(false);
  const [changePassword] = useChangePasswordMutation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [show, setShow] = useState({
    old: false,
    new: false,
    confirm: false,
  });

  const {
    register,
    handleSubmit,
    formState: {errors},
    reset,
  } = useForm<TChangePassword>();

  const onSubmit = async (data: FieldValues) => {
    const toastId = toast.loading('Updating password...');
    setLoading(true);

    if (data.newPassword !== data.confirmPassword) {
      toast.error('New password and confirm password does not match..!');
    }

    try {
      const res = await changePassword(data).unwrap();
      toast.success(res?.message, {id: toastId});
      dispatch(logout());
      navigate('/login');
      reset();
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
            Change Password
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Update your password to keep your account secure
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Old Password */}
            <div className="relative">
              <Input
                id="oldPassword"
                type={show.old ? 'text' : 'password'}
                placeholder="Enter old password"
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                className="w-full h-10 rounded-lg pr-10"
                {...register('oldPassword')}
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-muted-foreground cursor-pointer"
                onClick={() => setShow({...show, old: !show.old})}>
                {show.old ? <EyeOff /> : <Eye />}
              </button>
              {errors.oldPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.oldPassword.message}
                </p>
              )}
            </div>

            {/* New Password */}
            <div className="relative">
              <Input
                id="newPassword"
                type={show.new ? 'text' : 'password'}
                placeholder="Enter new password"
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                className="w-full h-10 rounded-lg pr-10"
                {...register('newPassword')}
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-muted-foreground cursor-pointer"
                onClick={() => setShow({...show, new: !show.new})}>
                {show.new ? <EyeOff /> : <Eye />}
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
                type={show.confirm ? 'text' : 'password'}
                placeholder="Confirm new password"
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                className="w-full h-10 rounded-lg pr-10"
                {...register('confirmPassword')}
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-muted-foreground cursor-pointer"
                onClick={() => setShow({...show, confirm: !show.confirm})}>
                {show.confirm ? <EyeOff /> : <Eye />}
              </button>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <Button
              disabled={loading}
              type="submit"
              className="w-full h-10 font-semibold text-base rounded-lg cursor-pointer hover:scale-102 transition-all duration-300 flex justify-center items-center gap-2">
              {loading && <Spinner />}
              Update Password
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChangePassword;
