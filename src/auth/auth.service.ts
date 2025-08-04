import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  // We inject the User repository to interact with the database
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async signUp(authCredentialsDto: AuthCredentialsDto): Promise<void> {
    const { email, password } = authCredentialsDto;

    const user = this.usersRepository.create({
      email,
      password,
    });

    try {
      await this.usersRepository.save(user);
    } catch (error) {
      // We check for the specific 'duplicate key' error code (23505 for PostgreSQL).
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      if (error.code === '23505') {
        throw new ConflictException('Email already exists');
      } else {
        throw error;
      }
    }
  }

  /**
   * Validates user credentials and returns an access token upon success.
   * @param authCredentialsDto - The user's email and password.
   * @returns A promise that resolves to an object containing the access token.
   */
  async signIn(
    authCredentialsDto: AuthCredentialsDto,
  ): Promise<{ accessToken: string }> {
    const { email, password } = authCredentialsDto;
    const user = await this.usersRepository.findOneBy({ email });

    // Check if user exists and if the provided password is correct.
    if (user && (await bcrypt.compare(password, user.password))) {
      // Create the JWT payload.
      const payload = { email };
      // Sign the payload to generate the token.
      const accessToken = this.jwtService.sign(payload);
      return { accessToken };
    } else {
      throw new UnauthorizedException('Please check your login credentials');
    }
  }
}
