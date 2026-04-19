import express from 'express';
import { startTimeTrack, stopTimeTrack, getTimeLogs } from '../controllers/timeLogController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.use(auth);

router.post('/start', startTimeTrack);
router.post('/stop', stopTimeTrack);
router.get('/', getTimeLogs);

export default router;
