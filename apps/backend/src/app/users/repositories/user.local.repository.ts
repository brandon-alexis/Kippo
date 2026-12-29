import type { User } from '@users/models/user.model.js';
import type { UserRepository } from './user.repository.js';

export class UserLocalRepository implements UserRepository {
  private users: User[];

  constructor() {
    this.users = [];
  }

  async register(user: User): Promise<User> {
    this.users.push(user);

    return user;
  }
}
