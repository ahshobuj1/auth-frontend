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
import {motion} from 'framer-motion';

const PasswordUpdated = () => {
  const navigate = useNavigate();

  return (
    <div className="container flex justify-center items-center min-h-screen bg-gradient-to-br ">
      <motion.div
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.5, ease: 'easeOut'}}
        className="w-full max-w-md">
        <Card className="shadow-2xl rounded-2xl overflow-hidden border border-green-100">
          <CardHeader className="text-center py-10">
            <motion.div
              initial={{scale: 0}}
              animate={{scale: 1}}
              transition={{type: 'spring', stiffness: 150, damping: 10}}>
              <CheckCircle className="mx-auto w-20 h-20 text-green-500 mb-4" />
            </motion.div>

            <CardTitle className="text-2xl font-bold tracking-tight text-gray-800">
              Password Updated Successfully 🎉
            </CardTitle>

            <CardDescription className="text-muted-foreground mt-3 text-base">
              You can now sign in with your new password and continue using your
              account securely.
            </CardDescription>
          </CardHeader>

          <CardContent className="flex justify-center mt-4 pb-10">
            <Button
              onClick={() => navigate('/login')}
              size="lg"
              className="w-2/3 h-11 text-base font-semibold rounded-xl hover:scale-105 transition-all duration-300">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

export default PasswordUpdated;
