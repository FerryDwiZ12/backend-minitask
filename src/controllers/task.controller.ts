import { Request, Response } from "express";
import * as taskService from "../services/task.service";
import { TaskStatus } from "../utils/statusValidator";

export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description } = req.body;
    if (!title) {
      res.status(400).json({ error: "Title wajib diisi" });
      return;
    }
    const newTask = await taskService.createTask(title, description);
    res.status(201).json(newTask);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllTasks = async (_req: Request, res: Response): Promise<void> => {
  try {
    const tasks = await taskService.getAllTasks();
    res.status(200).json(tasks);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTaskStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, actor } = req.body;

    if (!status || !actor) {
      res.status(400).json({ error: "Status baru dan Actor wajib dikirim" });
      return;
    }

    const updatedTask = await taskService.updateTaskStatus(id as string, status as TaskStatus, actor as string);

    res.status(200).json(updatedTask);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    await taskService.deleteTask(id as string);

    res.status(200).json({ message: "Task berhasil dihapus" });
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
};
