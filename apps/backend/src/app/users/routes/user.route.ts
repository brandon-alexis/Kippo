import { Hono } from 'hono';
import { UserController } from '@users/controllers/user.controller.js';
import { UserService } from '@users/services/user.service.js';
import { UserLocalRepository } from '@users/repositories/user.local.repository.js';

export const userRouter = new Hono();
const userRepository = new UserLocalRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userRouter.post('/', userController.register);
