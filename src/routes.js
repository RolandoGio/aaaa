import { Router } from 'express';
import { createTasksController } from './controllers/task.controller.js';
import { bus } from './events/bus.js';

const router = Router();
const tasks = createTasksController(bus);

router.get('/tasks', tasks.list);
router.get('/tasks/:id', tasks.get);
router.post('/tasks', tasks.create);
router.put('/tasks/:id', tasks.update);
router.delete('/tasks/:id', tasks.remove);

export default router;
