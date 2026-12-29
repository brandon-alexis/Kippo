import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { userRouter } from '@users/routes/user.route.js';

const app = new Hono();

// Settings
app.use(logger());
app.use(cors());

// Routes
app.route('/api/users', userRouter);

app.get('/', (c) => {
  return c.json({ message: 'Welcome to Kippo' });
});

export default app;
