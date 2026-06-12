import { AuditLog } from '../models/AuditLog';

export const getAuditLogsByTaskId = async (taskId: string) => {
  return await AuditLog.find({ taskId }).sort({ timestamp: 1 });
};