import { PrismaService } from 'prisma/prisma.service';
import { UserRepository } from '../../domain/repositories/user.repository';

export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}
  async findByLogin(login: string) {
    const user = await this.prisma.users.findUnique({
      where: {
        login: login,
      },
      select: {
        id: true,
        login: true,
        password: true,
      },
    });

    return user;
  }
}
