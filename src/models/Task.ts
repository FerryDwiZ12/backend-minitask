import { Schema, model, Document } from 'mongoose';
import { TaskStatus } from '../utils/statusValidator';

export interface ITask extends Document {
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<ITask>(
  {
    title: { 
      type: String, 
      required: [true, 'Title wajib diisi'], 
      trim: true 
    },
    description: { 
      type: String, 
      default: '' 
    },
    status: { 
      type: String, 
      enum: ['to_do', 'pending', 'in_progress', 'done'], 
      default: 'to_do' 
    }
  },
  { 
    timestamps: true
  }
);

export const Task = model<ITask>('Task', TaskSchema);