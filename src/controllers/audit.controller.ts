import { Request, Response } from 'express';
import * as auditService from '../services/audit.service';

export const getAuditLogs = async (req: Request, res: Response): Promise<void> => {
  try {
    const { taskId } = req.params;
    const logs = await auditService.getAuditLogsByTaskId(taskId as string);
    res.status(200).json(logs);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};