import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {useNavigate} from 'react-router';
import {AlertCircle} from 'lucide-react';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
      <Card className="max-w-md w-full p-6 text-center shadow-xl rounded-2xl border border-gray-100">
        <CardHeader className="mb-4">
          <AlertCircle className="mx-auto w-16 h-16 text-red-500 mb-4" />
          <CardTitle className="text-4xl font-bold tracking-tight">
            404
          </CardTitle>
          <CardDescription className="text-muted-foreground mt-2">
            Oops! The page you are looking for does not exist.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            onClick={() => navigate('/')}
            className="w-full h-10 font-semibold text-base rounded-lg hover:scale-102 transition-all duration-300">
            Go Back Home
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default ErrorPage;
