import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Play, Square, CheckCircle, Clock } from 'lucide-react';
import API_BASE_URL from '../api/config';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [timeLogs, setTimeLogs] = useState([]);
  const [activeTimer, setActiveTimer] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [tasksRes, logsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/tasks`),
        axios.get(`${API_BASE_URL}/api/timelogs`)
      ]);
      setTasks(tasksRes.data);
      setTimeLogs(logsRes.data);
      
      const active = logsRes.data.find(log => !log.endTime);
      if (active) setActiveTimer(active);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const startTimer = async (taskId) => {
    try {
      await axios.post(`${API_BASE_URL}/api/timelogs/start`, { taskId });
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error starting timer');
    }
  };

  const stopTimer = async () => {
    try {
      await axios.post(`${API_BASE_URL}/api/timelogs/stop`);
      setActiveTimer(null);
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Error stopping timer');
    }
  };

  // Calculations
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'Completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
  
  const totalTimeSeconds = timeLogs.reduce((acc, log) => {
    if (log.duration) return acc + log.duration;
    if (!log.endTime) return acc + Math.round((new Date() - new Date(log.startTime)) / 1000);
    return acc;
  }, 0);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 border-b pb-4">Dashboard Overview</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow-lg rounded-xl border border-indigo-50 transform transition hover:-translate-y-1">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-indigo-100 rounded-md p-3">
                <CheckCircle className="h-6 w-6 text-indigo-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Tasks</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{totalTasks}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-xl border border-green-50 transform transition hover:-translate-y-1">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-100 rounded-md p-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Completed</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{completedTasks}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-xl border border-yellow-50 transform transition hover:-translate-y-1">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-100 rounded-md p-3">
                <CheckCircle className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">In Progress</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{inProgressTasks}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow-lg rounded-xl border border-purple-50 transform transition hover:-translate-y-1">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-purple-100 rounded-md p-3">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Time Tracked</dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900">{formatTime(totalTimeSeconds)}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Active Tasks & Time Tracking */}
      <div className="bg-white shadow-lg rounded-xl mt-8">
        <div className="px-4 py-5 border-b border-gray-200 sm:px-6 flex justify-between items-center bg-gray-50 rounded-t-xl">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Current Work</h3>
          {activeTimer && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 animate-pulse">
              Timer Active
            </span>
          )}
        </div>
        <div className="p-4 sm:p-6">
          {activeTimer && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex justify-between items-center shadow-sm">
              <div>
                <h4 className="font-semibold text-red-800">Currently Working On:</h4>
                <p className="text-red-600 mt-1">{activeTimer.taskId?.title}</p>
                <p className="text-xs text-red-500 mt-1">Started: {new Date(activeTimer.startTime).toLocaleTimeString()}</p>
              </div>
              <button
                onClick={stopTimer}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                <Square className="w-5 h-5 mr-2" />
                Stop Timer
              </button>
            </div>
          )}

          <h4 className="font-medium text-gray-900 mb-4 text-lg">In Progress Tasks</h4>
          <div className="space-y-3">
            {tasks.filter(t => t.status === 'In Progress').length === 0 ? (
                <p className="text-gray-500 italic p-4 bg-gray-50 rounded-lg text-center">No tasks currently in progress.</p>
            ) : (
                tasks.filter(t => t.status === 'In Progress').map(task => (
                <div key={task._id} className="flex justify-between items-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition">
                    <div>
                        <h5 className="font-medium text-gray-900">{task.title}</h5>
                        <p className="text-sm text-gray-500 mt-1">{task.description}</p>
                    </div>
                    {!activeTimer && (
                        <button
                        onClick={() => startTimer(task._id)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent shadow-sm text-sm font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none"
                        >
                        <Play className="w-4 h-4 mr-1" />
                        Start Tracking
                        </button>
                    )}
                </div>
                ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
