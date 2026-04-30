import express from 'express';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  startTaskTimer,
  stopTaskTimer,
  completeTask
} from '../controllers/taskController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.use(auth);

router.route('/').get(getTasks).post(createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/:id/start', startTaskTimer);
router.post('/:id/stop', stopTaskTimer);
router.post('/:id/complete', completeTask);

export default router;
