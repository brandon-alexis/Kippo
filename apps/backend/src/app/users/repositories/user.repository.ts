import type { User } from '@users/models/user.model.js';

export interface UserRepository {
  register(user: User): Promise<User>;
}
