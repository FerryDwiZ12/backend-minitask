import { Router } from 'express';
import * as taskController from '../controllers/task.controller';
import * as auditController from '../controllers/audit.controller';

const router = Router();

// Task Routes
router.post('/tasks', taskController.createTask);
router.get('/tasks', taskController.getAllTasks);
router.put('/tasks/:id/status', taskController.updateTaskStatus);
router.delete('/tasks/:id', taskController.deleteTask);

// Audit Log 
router.get('/tasks/:taskId/audit-logs', auditController.getAuditLogs);


export default router;