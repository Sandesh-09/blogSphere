export type User = {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

export type Post = {
  _id: string;
  title: string;
  slug: string;
  body: string;
  author: User;
  createdAt: string;
  updatedAt: string;
};

export type ApiError = {
  message: string;
  errors?: Array<{ field: string; message: string }>;
};
