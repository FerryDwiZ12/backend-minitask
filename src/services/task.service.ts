import { Task } from '../models/Task';
import { AuditLog } from '../models/AuditLog';
import { isValidTransition, TaskStatus } from '../utils/statusValidator';

export const createTask = async (title: string, description?: string) => {
  return await Task.create({ title, description });
};


export const getAllTasks = async () => {
  return await Task.find().sort({ createdAt: -1 });
};


export const deleteTask = async (taskId: string) => {
  const result = await Task.findByIdAndDelete(taskId);
  if (!result) {
    throw new Error('Task tidak ditemukan');
  }
  return result;
};


export const updateTaskStatus = async (taskId: string, newStatus: TaskStatus, actor: string) => {
  if (!actor) {
    throw new Error('Actor harus ditentukan untuk mengubah status');
  }

  try {
    const task = await Task.findById(taskId);
    if (!task) {
      throw new Error('Task tidak ditemukan');
    }

    if (task.status === newStatus) {
      return task;
    }

    if (!isValidTransition(task.status, newStatus)) {
      throw new Error(`Transisi status tidak valid dari "${task.status}" ke "${newStatus}"`);
    }

    const oldStatus = task.status;

    task.status = newStatus;
    await task.save();

    await AuditLog.create({
      taskId: task._id,
      actor: actor,
      fromStatus: oldStatus,
      toStatus: newStatus
    });

    return task;
  } catch (error) {
    throw error;
  }
};