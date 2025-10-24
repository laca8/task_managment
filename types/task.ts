
export interface Task {
    id: string;
    description: string;
    completed: boolean;
    createdAt: Date;
}

/**
 * Props for TaskItem component
 */
export interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

/**
 * Props for TaskForm component
 */
export interface TaskFormProps {
    onAddTask: (description: string) => void;
}

/**
 * Props for TaskList component
 */
export interface TaskListProps {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}