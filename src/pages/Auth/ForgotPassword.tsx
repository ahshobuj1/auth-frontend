import {useState} from 'react';
import {useForm, type FieldValues} from 'react-hook-form';
import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {Mail} from 'lucide-react';
import {toast} from 'sonner';
import {Spinner} from '@/components/ui/spinner';
import type {TError} from '@/types';
import {useForgotPasswordMutation} from '@/redux/features/auth/authApi';

type TForgotPassword = {
  email: string;
};

const ForgotPassword = () => {
  const [loading, setLoading] = useState(false);
  const [forgotPassword] = useForgotPasswordMutation();
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<TForgotPassword>();

  const onSubmit = async (values: FieldValues) => {
    const toastId = toast.loading('Sending reset link...');
    setLoading(true);

    try {
      const result = await forgotPassword(values).unwrap();
      if (result?.success) toast.success(result?.message, {id: toastId});
      toast.success(
        `Password reset link sent successfully! Check your email: ${values.email}`,
        {id: toastId}
      );
    } catch (error: unknown) {
      setLoading(false);
      const err = error as TError;
      const errorMessage = err?.data?.message || 'Failed to send reset link!';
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
            Forgot Password?
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your email address and we’ll send you a reset link
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Email Input */}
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
                    message: 'Invalid email address',
                  },
                })}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              disabled={loading}
              type="submit"
              className="w-full h-10 font-semibold text-base rounded-lg cursor-pointer hover:scale-102 transition-all duration-300">
              {loading && <Spinner />} Send Reset Link
            </Button>

            <p className="text-sm text-center text-muted-foreground">
              Remember your password?{' '}
              <a
                href="/login"
                className="text-blue-500 font-semibold hover:underline">
                Go back to login
              </a>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPassword;
