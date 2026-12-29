import type { User } from '@users/models/user.model.js';
import type { UserRepository } from '@users/repositories/user.repository.js';
import { hash } from 'crypto';

export class UserService {
  constructor(private readonly repository: UserRepository) {}

  async register(user: User): Promise<User> {
    const hashedPassword = hash(user.password, 'hello');
    const newUser: User = { ...user, password: hashedPassword };
    const createdUser = this.repository.register(newUser);

    return createdUser;
  }
}
