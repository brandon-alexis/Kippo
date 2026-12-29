import type { Context } from 'hono';
import type { User } from '@users/models/user.model.js';
import type { UserService } from '@users/services/user.service.js';

interface Test {
  fullname: string;
  email: string;
  password: string;
}

export class UserController {
  constructor(private readonly service: UserService) {}

  async register(c: Context) {
    const body = c.req.json<Test>();
    return c.json({ data: body, message: 'Recibido' }, 200);
  }
}
