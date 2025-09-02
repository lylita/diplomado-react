export type UsersFilterStatusType = 'active' | 'inactive' | 'all';

export type UsersType = {
  id: number;
  username: string;
  password: string;
  status: string;
};
