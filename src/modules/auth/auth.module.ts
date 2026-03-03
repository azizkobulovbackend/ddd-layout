import { Module } from '@nestjs/common';
import { AuthController } from './presentation/auth.controller';
import { LoginUseCase } from './application/use-cases/login.use-case';
import { HashService } from './infrastructure/services/hash.service';
import { JwtService } from './infrastructure/services/jwt.service';
import { UserRepositoryImpl } from './infrastructure/repositories/user.repository.impl';
import { PrismaModule } from '@app/prisma';

@Module({
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [
    LoginUseCase,
    HashService,
    JwtService,
    {
      provide: 'UserRepository',
      useClass: UserRepositoryImpl,
    },
  ],
})
export class AuthModule {}
