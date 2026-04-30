import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import User from './models/User.js';
import Task from './models/Task.js';
import TimeLog from './models/TimeLog.js';
import connectDatabase from './config/db.js';

dotenv.config();

const seedDemoData = async () => {
  try {
    await connectDatabase();
    
    const email = 'abc@gmail.com';
    let user = await User.findOne({ email });
    
    if (!user) {
      console.log('Creating demo user...');
      const hashedPassword = await bcrypt.hash('demo123', 10);
      user = await User.create({
        username: 'Demo User',
        email: email,
        password: hashedPassword
      });
      console.log('Demo user created with password: demo123');
    } else {
      console.log('Demo user already exists. Cleaning up their old demo tasks...');
      await Task.deleteMany({ createdBy: user._id });
      await TimeLog.deleteMany({ userId: user._id });
    }

    console.log('Inserting demo tasks...');
    
    // Create Tasks
    const tasks = await Task.insertMany([
      { title: 'Redesign Landing Page', description: 'Update the hero section to match the new light theme design system.', priority: 'High', status: 'Completed', createdBy: user._id },
      { title: 'API Integration for Payment Gateway', description: 'Connect Stripe API for processing subscription payments securely.', priority: 'High', status: 'In Progress', createdBy: user._id },
      { title: 'Write Unit Tests for Auth Module', description: 'Ensure 90% code coverage for login, register, and token verification flows.', priority: 'Medium', status: 'Pending', createdBy: user._id },
      { title: 'Fix Navigation Bug on Mobile', description: 'The hamburger menu is overlapping with the brand logo on screens smaller than 375px.', priority: 'Low', status: 'Completed', createdBy: user._id },
      { title: 'Database Schema Migration', description: 'Migrate old user records to include the new preferences object.', priority: 'High', status: 'In Progress', createdBy: user._id }
    ]);

    console.log('Inserting realistic time logs...');
    
    const timeLogs = [];
    
    // Helper to add time log
    const addLog = (taskIndex, durationInSeconds) => {
      const endTime = new Date();
      const startTime = new Date(endTime.getTime() - (durationInSeconds * 1000));
      timeLogs.push({
        taskId: tasks[taskIndex]._id,
        userId: user._id,
        startTime: startTime,
        endTime: endTime,
        duration: durationInSeconds
      });
    };

    // Task 0: Redesign Landing Page (Completed) -> 4h 15m = 15300s
    addLog(0, 10000);
    addLog(0, 5300);
    
    // Task 1: API Integration (In Progress) -> 2h 30m = 9000s
    addLog(1, 9000);
    
    // Task 3: Fix Nav Bug (Completed) -> 45m = 2700s
    addLog(3, 2700);
    
    // Task 4: DB Migration (In Progress) -> 5h 20m = 19200s
    addLog(4, 7200);
    addLog(4, 12000);

    await TimeLog.insertMany(timeLogs);
    
    console.log('====================================');
    console.log('✅ Demo data seeded successfully!');
    console.log('Login Email: abc@gmail.com');
    console.log('Login Password: demo123 (if newly created)');
    console.log('====================================');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedDemoData();
