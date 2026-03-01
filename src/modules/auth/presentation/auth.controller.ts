import { Body, Post } from '@nestjs/common';
import { LoginUseCase } from '../application/use-cases/login.use-case';
import { AuthLoginDto } from './dto/login.dto';

export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

  @Post('login')
  async login(@Body() body: AuthLoginDto) {
    return this.loginUseCase.execute(body);
  }
}
