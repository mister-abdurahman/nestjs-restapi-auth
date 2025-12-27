import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import type { SigninData } from './auth.service';
import { type ExtendedRequest } from './guards/auth.guard';
import { PassportLocalGuard } from './guards/passport-local.guard';
import { PassportJwtAuthGuard } from './guards/passport-jwt.guard';
// import { UsersService } from 'src/users/users.service';

@Controller('auth-v2')
export class PassportController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @UseGuards(PassportLocalGuard) //does the verify and adds the user info to the req body through the local strategy file.
  login(@Request() request: { user: SigninData }) {
    return this.authService.signin(request.user);
  }

  @Get('me')
  @UseGuards(PassportJwtAuthGuard)
  getUserInfo(@Request() request: ExtendedRequest): ExtendedRequest['user'] {
    return request.user;
  }
}
