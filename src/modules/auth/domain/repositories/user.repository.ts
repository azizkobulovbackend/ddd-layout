export abstract class UserRepository {
  abstract findByLogin(login: string);
}
