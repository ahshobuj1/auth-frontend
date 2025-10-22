import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {CheckCircle} from 'lucide-react';
import {useNavigate} from 'react-router';

const AccountCreated = () => {
  const navigate = useNavigate();

  return (
    <div className="container flex justify-center items-center min-h-screen bg-muted/20">
      <Card className="w-full max-w-md shadow-xl rounded-xl p-6 text-center py-10">
        <CardHeader>
          <CheckCircle className="mx-auto w-16 h-16 text-green-500 mb-4" />
          <CardTitle className="text-3xl font-bold tracking-tight">
            Account Created Successfully!
          </CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            Your account has been activated. You can now log in to your account.
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-6">
          <Button
            onClick={() => navigate('/login')}
            className="w-full h-10 font-semibold text-base rounded-lg hover:scale-102 transition-all duration-300 cursor-pointer">
            Go to Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default AccountCreated;
