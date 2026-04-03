export interface Task {
    readonly id: string;
    readonly title: string;
    readonly description: string;
    readonly status: TaskStatus;
    readonly priority: Priority;
    readonly createdAt: Date | null;
    readonly dueDate: Date | null;
    readonly assignee: string | null;
}

export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';

// type guard for runtime validation
export function isValidStatus(status: string): status is TaskStatus {
    return ['todo', 'in-progress', 'review', 'done'].includes(status);
}

// Helper type for creating Task(partial with required fields)
export type CreateTaskInput = Omit<Task, 'id' | 'createdAt'> & { createdAt?: Date; };
