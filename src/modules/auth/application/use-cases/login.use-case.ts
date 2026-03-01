import { Injectable, BadRequestException } from '@nestjs/common';
import { UserRepository } from '../../domain/repositories/user.repository';
import { HashService } from '../../infrastructure/services/hash.service';
import { JwtService } from '../../infrastructure/services/jwt.service';
import { AuthLoginDto } from '../../presentation/dto/login.dto';
import { access } from 'fs';

@Injectable()
export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly hashService: HashService,
    private readonly jwtService: JwtService,
  ) {}

  async execute(data: AuthLoginDto): Promise<string> {
    const user = await this.userRepository.findByLogin(data.login);

    if (!user) throw new BadRequestException('User not found');

    if (!this.hashService.compare(data.password, user.password)) {
      throw new BadRequestException('Incorrect password');
    }

    const acccessToken = this.jwtService.sign({
      id: user.id,
      login: user.login,
    });

    return acccessToken;
  }
}
