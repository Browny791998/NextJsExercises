export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: { city: string; street: string };
  company: { name: string };
};

export type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};
