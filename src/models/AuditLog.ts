import { Schema, model, Document, Types } from "mongoose";
import { TaskStatus } from "../utils/statusValidator";

export interface IAuditLog extends Document {
  taskId: Types.ObjectId;
  actor: string;
  fromStatus: TaskStatus;
  toStatus: TaskStatus;
  timestamp: Date;
}

const AuditLogSchema = new Schema<IAuditLog>({
  taskId: {
    type: Schema.Types.ObjectId,
    ref: "Task",
    required: true,
  },
  actor: {
    type: String,
    required: [true, "Actor wajib diisi (dropdown di frontend)"],
  },
  fromStatus: {
    type: String,
    enum: ["to_do", "pending", "in_progress", "done"],
    required: true,
  },
  toStatus: {
    type: String,
    enum: ["to_do", "pending", "in_progress", "done"],
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

const blockMutation = function (next: any) {
  next(new Error("Gagal: Audit log bersifat immutable (tidak dapat diubah atau dihapus)."));
};

AuditLogSchema.pre("updateOne", blockMutation);
AuditLogSchema.pre("findOneAndUpdate", blockMutation);
AuditLogSchema.pre("updateMany", blockMutation);
AuditLogSchema.pre("deleteOne", blockMutation);
AuditLogSchema.pre("findOneAndDelete", blockMutation);
AuditLogSchema.pre("deleteMany", blockMutation);

export const AuditLog = model<IAuditLog>("AuditLog", AuditLogSchema);
