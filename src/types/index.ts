// export type TUser = {
//   name: string;
//   email: string;
//   password?: string;
//   avatar?: string;
//   status: 'in-progress' | 'blocked';
//   role: 'user' | 'admin';
//   isDeleted: boolean;
// };

export type TError = {
  status: number;
  data: {
    success: boolean;
    message: string;
    errorSources?: [{path: string; message: string}];
    stack?: null | string;
  };
};
