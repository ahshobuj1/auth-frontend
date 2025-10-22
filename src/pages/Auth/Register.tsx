import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {User, Lock, Eye, EyeOff, Mail} from 'lucide-react';
import {Link, useNavigate} from 'react-router';
import {useForm, type FieldValues} from 'react-hook-form';
import {useState} from 'react';
import {Spinner} from '@/components/ui/spinner';
import {useRegisterAccountMutation} from '@/redux/features/auth/authApi';
import {toast} from 'sonner';
import type {TError} from '@/types';
import {FcGoogle} from 'react-icons/fc';

type TRegisterForm = {
  name: string;
  email: string;
  password: string;
};

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [registerAccount] = useRegisterAccountMutation();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<TRegisterForm>();

  const onSubmit = async (values: FieldValues) => {
    const toastId = toast.loading('Registering your account...');
    setLoading(true);

    try {
      const res = await registerAccount(values).unwrap();
      // console.log(res);
      toast.success(res?.message, {id: toastId});
      const activate_token = res?.data?.activationToken;
      navigate(`/activate-account?activate_token=${activate_token}`);
    } catch (error: unknown) {
      console.log(error);
      setLoading(false);
      const err = error as TError;
      const message = err?.data?.message || 'Something went wrong!';
      toast.error(message, {id: toastId});
    }
  };

  return (
    <div className="container flex justify-center items-center min-h-screen ">
      <Card className="w-full max-w-md shadow-lg rounded-xl py-10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">
            Create Account
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Sign up to get started
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name */}
            <div>
              <Input
                id="name"
                type="text"
                placeholder="Enter your name"
                icon={<User className="w-4 h-4 text-muted-foreground" />}
                className="w-full h-10 rounded-lg"
                {...register('name', {required: 'Name is required'})}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                icon={<Mail className="w-4 h-4 text-muted-foreground" />}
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
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                icon={<Lock className="w-4 h-4 text-muted-foreground" />}
                className="w-full h-10 rounded-lg pr-10"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {value: 6, message: 'Minimum 6 characters'},
                })}
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-muted-foreground cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <Button
              disabled={loading}
              type="submit"
              className="w-full h-10 font-semibold text-base rounded-lg cursor-pointer hover:scale-102 transition-all duration-300 flex justify-center items-center gap-2">
              {loading && <Spinner />}
              Register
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
                Already have an account?{' '}
                <Link to="/login" className="text-blue-500 font-semibold">
                  Login
                </Link>
              </h5>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
