import {Input} from '@/components/ui/input';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {useForm, type FieldValues} from 'react-hook-form';
import {useNavigate, useSearchParams} from 'react-router';
import {useState} from 'react';
import {Spinner} from '@/components/ui/spinner';
import {toast} from 'sonner';
import type {TError} from '@/types';
import {useActivateUserMutation} from '@/redux/features/auth/authApi';

type TActivateForm = {
  otp: string;
};

const ActivateAccount = () => {
  const [loading, setLoading] = useState(false);
  const [activateUser] = useActivateUserMutation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activate_token = searchParams.get('activate_token');

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<TActivateForm>();

  const onSubmit = async (values: FieldValues) => {
    if (!activate_token) {
      toast.error('Activation token not found!');
      return;
    }

    const toastId = toast.loading('Activating user account...');
    setLoading(true);

    const data = {activate_code: values.otp, activate_token};

    try {
      const res = await activateUser(data).unwrap();
      toast.success(res?.message, {id: toastId});
      navigate('/account-created');
    } catch (error: unknown) {
      setLoading(false);
      const err = error as TError;
      const message = err?.data?.message || 'Something went wrong!';
      toast.error(message, {id: toastId});
    }
  };

  return (
    <div className="container flex justify-center items-center min-h-screen bg-muted/20">
      <Card className="w-full max-w-md shadow-lg rounded-xl py-10">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold tracking-tight">
            Activate Account
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter the 4-digit OTP sent to your email
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <Input
                id="otp"
                type="text"
                placeholder="Enter 4-digit OTP"
                className="w-full h-10 rounded-lg text-center tracking-widest text-lg"
                maxLength={4}
                {...register('otp', {
                  required: 'OTP is required',
                  pattern: {
                    value: /^[0-9]{4}$/,
                    message: 'OTP must be 4 digits',
                  },
                })}
              />
              {errors.otp && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.otp.message}
                </p>
              )}
            </div>

            <Button
              disabled={loading}
              type="submit"
              className="w-full h-10 font-semibold text-base rounded-lg cursor-pointer hover:scale-102 transition-all duration-300 flex justify-center items-center gap-2">
              {loading && <Spinner />}
              Activate Account
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActivateAccount;
