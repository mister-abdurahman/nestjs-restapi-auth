import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

export interface AuthResult {
  username: string;
  userId: string;
  accessToken: string;
}
export interface AuthInput {
  username: string;
  password: string;
}
export interface SigninData {
  userId: string;
  username: string;
}

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  validateUser(username: string, password: string): SigninData | null {
    const user = this.usersService.findUserByName(username);
    if (user && user.password === password) {
      return {
        userId: user.userId,
        username: user.username,
      };
    }
    return null;
  }

  async authenticate(username: string, password: string): Promise<AuthResult> {
    const user = this.validateUser(username, password);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }
    return this.signin(user);
  }

  async signin(user: SigninData): Promise<AuthResult> {
    const payload = { username: user.username, sub: user.userId };
    return {
      userId: user.userId,
      username: user.username,
      accessToken: await this.jwtService.signAsync(payload),
    };
  }
}
