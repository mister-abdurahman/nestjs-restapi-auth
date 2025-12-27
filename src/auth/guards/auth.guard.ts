import {
  CanActivate,
  Injectable,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

export interface ExtendedRequest extends Request {
  user?: {
    userId: string;
    username: string;
  };
}

interface Payload {
  sub: string;
  username: string;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}
  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<ExtendedRequest>();
    const authorization = request.headers.authorization;
    const token = authorization?.split(' ')[1];

    if (!token) throw new UnauthorizedException('No token provided');

    try {
      const payload: Payload = await this.jwtService.verifyAsync(token);
      request.user = {
        userId: payload.sub,
        username: payload.username,
      };
      return true;
    } catch (error) {
      console.error('Token verification failed:', error);
      throw new UnauthorizedException('Invalid Token!.');
    }
  }
}
