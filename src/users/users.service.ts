import { Injectable } from '@nestjs/common';

export interface UserType {
  userId: string;
  username: string;
  password: string;
}

const users = [
  {
    userId: '1',
    username: 'john_doe',
    password: 'secure_password',
  },
  {
    userId: '2',
    username: 'mike_larry',
    password: 'secure_password',
  },
  {
    userId: '1',
    username: 'james_adam',
    password: 'secure_password',
  },
];

@Injectable()
export class UsersService {
  findUserByName(username: string): UserType | undefined {
    return users.find((el) => el.username === username);
  }
}
