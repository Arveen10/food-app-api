import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { ConfigService } from '@nestjs/config';

// Define the shape of the payload we expect in the JWT
interface JwtPayload {
  email: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private configService: ConfigService,
  ) {
    // Configure the strategy
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get('JWT_SECRET')!,
    });
  }

  /**
   * This method is called automatically by Passport after it verifies the token's signature.
   * The payload of the token is passed as an argument.
   * @param payload - The decoded JWT payload.
   * @returns The user object if found, otherwise throws an error.
   */
  async validate(payload: JwtPayload): Promise<User> {
    const { email } = payload;
    const user = await this.usersRepository.findOneBy({ email });

    if (!user) {
      // If no user is found with that email, the token is considered invalid.
      throw new UnauthorizedException();
    }

    // The user object returned here will be injected into the request object
    // of any protected route.
    return user;
  }
}
