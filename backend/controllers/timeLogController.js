import TimeLog from '../models/TimeLog.js';
import Task from '../models/Task.js';

export const startTimeTrack = async (req, res) => {
  try {
    const { taskId } = req.body;
    
    // Check if task exists and belongs to user
    const task = await Task.findOne({ _id: taskId, createdBy: req.userId });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // Check if there's already an active time log
    const activeLog = await TimeLog.findOne({ userId: req.userId, endTime: { $exists: false } });
    if (activeLog) {
      return res.status(400).json({ message: 'A timer is already active' });
    }

    const timeLog = new TimeLog({
      taskId,
      userId: req.userId,
      startTime: new Date(),
    });
    await timeLog.save();

    // Update task status to In Progress if it was Pending
    if (task.status === 'Pending') {
      task.status = 'In Progress';
      await task.save();
    }

    res.status(201).json(timeLog);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const stopTimeTrack = async (req, res) => {
  try {
    const timeLog = await TimeLog.findOne({ 
      userId: req.userId, 
      endTime: { $exists: false } 
    }).sort({ startTime: -1 });

    if (!timeLog) {
      return res.status(404).json({ message: 'No active timer found' });
    }

    timeLog.endTime = new Date();
    timeLog.duration = Math.round((timeLog.endTime - timeLog.startTime) / 1000); // duration in seconds
    await timeLog.save();

    res.json(timeLog);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getTimeLogs = async (req, res) => {
  try {
    const timeLogs = await TimeLog.find({ userId: req.userId }).populate('taskId', 'title');
    res.json(timeLogs);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
