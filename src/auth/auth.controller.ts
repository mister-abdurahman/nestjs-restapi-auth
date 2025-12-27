import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import type { AuthResult } from './auth.service';
import { AuthGuard, type ExtendedRequest } from './guards/auth.guard';
// import { UsersService } from 'src/users/users.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login(
    @Body() input: { username: string; password: string },
  ): Promise<AuthResult> {
    if (!input?.username || !input?.password) {
      throw new UnauthorizedException('Enter input(s) before submission!');
    }
    return this.authService.authenticate(input.username, input.password);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  getUserInfo(@Request() request: ExtendedRequest): ExtendedRequest['user'] {
    return request.user;
  }
}
