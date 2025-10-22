import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {Spinner} from '@/components/ui/spinner';
import {useGetMyProfileQuery} from '@/redux/api/userApi';

const MyProfile = () => {
  const {data, isLoading, isError} = useGetMyProfileQuery({});

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex justify-center items-center min-h-screen text-red-500">
        Failed to load profile.
      </div>
    );
  }

  const {user} = data.data;

  return (
    <div className="container mx-auto py-10 px-4">
      <Card className="max-w-lg mx-auto shadow-xl rounded-2xl border border-gray-100">
        <CardHeader className="text-center py-8">
          <CardTitle className="text-2xl font-bold">{user.name}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {user.email}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Role:</span>
            <span className="text-gray-600 capitalize">{user.role}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Status:</span>
            <span className="text-gray-600 capitalize">{user.status}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Joined:</span>
            <span className="text-gray-600">
              {new Date(user.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Last Updated:</span>
            <span className="text-gray-600">
              {new Date(user.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MyProfile;
