export type TaskStatus = "to_do" | "pending" | "in_progress" | "done";

export const VALID_TRANSITIONS: Record<TaskStatus, TaskStatus[]> = {
  to_do: ["pending"],
  pending: ["in_progress"],
  in_progress: ["done"],
  done: [],
};

export function isValidTransition(current: TaskStatus, next: TaskStatus): boolean {
  return VALID_TRANSITIONS[current].includes(next);
}
