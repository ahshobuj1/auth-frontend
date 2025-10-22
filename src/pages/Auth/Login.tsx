import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {Checkbox} from '@/components/ui/checkbox';
import {User, Mail, Eye, EyeOff} from 'lucide-react';
import {Link, useNavigate} from 'react-router';
import {useForm, type FieldValues} from 'react-hook-form';
import {Label} from '@/components/ui/label';
import {FcGoogle} from 'react-icons/fc';
import {useState} from 'react';
import {Spinner} from '@/components/ui/spinner';
import {useLoginMutation} from '@/redux/features/auth/authApi';
import {useAppDispatch} from '@/redux/hooks';
import type {TError} from '@/types';
import {verifyToken} from '@/utils/verifyToken';
import {setUser} from '@/redux/features/auth/authSlice';
import {toast} from 'sonner';

type TLoginForm = {
  email: string;
  password: string;
};

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [login] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<TLoginForm>();

  const onSubmit = async (values: FieldValues) => {
    const toastId = toast.loading('Logging in...');
    setLoading(true);

    try {
      const result = await login(values).unwrap();
      console.log(result);
      const user = verifyToken(result.data.accessToken);

      if (result?.success) {
        dispatch(setUser({user, token: result?.data?.accessToken}));
        // localStorage.setItem('token', result?.data?.accessToken);
        toast.success(result?.message, {id: toastId});
        navigate(`/`);
      }

      toast.success(result?.message, {id: toastId});
    } catch (error: unknown) {
      setLoading(false);

      const err = error as TError;
      console.log(err);
      const errorMessage = err?.data?.message || 'Something went wrong!';

      toast.error(errorMessage, {
        id: toastId,
      });
    }
  };

  return (
    <div className="container flex justify-center items-center min-h-screen bg-muted/20">
      <Card className="w-full max-w-md shadow-lg rounded-xl py-10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">
            Welcome Back
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Sign in to continue to your account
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
                icon={<User className="w-4 h-4 text-muted-foreground" />}
                className="w-full h-10 rounded-lg"
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Invalid email',
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  icon={<Mail className="w-4 h-4 text-muted-foreground" />}
                  className="w-full h-10 rounded-lg pr-10"
                  {...register('password', {required: 'Password is required'})}
                />
                <button
                  type="button"
                  className="absolute right-3 top-2 text-muted-foreground cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center space-x-2">
                <Checkbox className="cursor-pointer" />
                <Label className="font-normal text-muted-foreground cursor-pointer">
                  Remember me
                </Label>
              </div>
              <Link
                to="/forgot-password"
                className="font-medium text-primary hover:underline">
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <Button
              disabled={loading}
              type="submit"
              className="w-full h-10 font-semibold text-base rounded-lg cursor-pointer hover:scale-102 transition-all duration-300">
              {loading && <Spinner />}
              Login
            </Button>

            <div>
              <div className="mt-0 mb-6 grid grid-cols-5 items-center justify-center">
                <div className="border-[1px] border-[#919EAB3D] h-[1px] col-span-2"></div>
                <p className="px-2 col-span-1 text-center">OR</p>
                <div className="border-[1px] border-[#919EAB3D]  h-[1px] col-span-2"></div>
              </div>

              <button className="py-3 text-base font-bold w-full rounded-lg cursor-pointer hover:scale-102 transition-all duration-300 flex justify-center items-center gap-2 text-[#637381] border-[1px] border-[#919EAB52] mb-8 ">
                <FcGoogle className="text-2xl" /> Continue with Google
              </button>

              <h5 className="text-sm font-normal text-center">
                Don not have an account?{' '}
                <Link to="/register" className="text-blue-500 font-semibold">
                  Get started
                </Link>
              </h5>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
