import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { SigninData } from '../auth.service';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET')!,
    });
  }

  validate(payload: { sub: string; username: string }): SigninData {
    return { userId: payload.sub, username: payload.username };
  }
}
