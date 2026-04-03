import { computed, Injectable, signal } from '@angular/core';
import { CreateTaskInput, Task, TaskStatus } from '../core/types/task';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  // Private state signals(encapuslated)
  private readonly tasksSignal = signal<Task[]>([]);
  private readonly filterStatusSignal = signal<TaskStatus | null>(null);
  private readonly searchQuerySignal = signal<string>('');

  // Public readonly signals (exposed via getters)
  readonly task = this.tasksSignal.asReadonly();
  readonly filterStatus = this.filterStatusSignal.asReadonly();
  readonly searchQuery = this.searchQuerySignal.asReadonly();

  // Computed derived state
  readonly filteredTask = computed(() => {
    let tasks = this.tasksSignal();

    // Apply status filter
    const statusFilter = this.filterStatusSignal();
    if(statusFilter){
      tasks = tasks.filter(t => t.status === statusFilter);
    }

    // Apply search filter
    const query = this.searchQuerySignal().toLowerCase();
    if(query){
      tasks = tasks.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.description.toLocaleLowerCase().includes(query)
      );
    }

    return tasks;
  });
  
  readonly stats = computed(() => {
    const tasks = this.tasksSignal();
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'done').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const compRate = total === 0 ? 0 : (completed / total) * 100;
    const highPriority = tasks.filter(t => t.priority === 'high').length;
    const overdue = tasks.filter(t => t.dueDate && t.dueDate < new Date() && t.status !== 'in-progress').length;
    return {
      total,
      completed,
      inProgress,
      completionRate: compRate,
      highPriority,
      overdue
    };
  });

  constructor() {
    // Load mock data
    this.loadMockData();
  }

  addTask(input: CreateTaskInput): void {
    const newTask: Task = {
      ...input,
      id: crypto.randomUUID(),
      createdAt: input.createdAt || new Date(),
    }   
    
    this.tasksSignal.update(tasks => [...tasks, newTask]);
  }

  updateTaskStatus(id: string, status: TaskStatus): void{
    this.tasksSignal.update(tasks =>
      tasks.map(t =>
        t.id === id ? { ...t, status } : t
      )
    )
  }

  getTaskById(id: string): Task | undefined {
    return this.tasksSignal().find(t => t.id === id);
  }

  deleteTask(id: string): void{
    this.tasksSignal.update(t => t.filter(task => task.id !== id));
  }

  setFilterStatus(status: TaskStatus | null): void{
    this.filterStatusSignal.set(status);
  }

  setSearchQuery(query: string): void {
    this.searchQuerySignal.set(query);
  }

  private loadMockData(): void {
      const mockTasks: Task[] = [
        {
          id: '1',
          title: 'Design system architecture',
          description: 'Create component structure and state management strategy',
          status: 'done',
          priority: 'high',
          createdAt: new Date('2024-01-15'),
          dueDate: new Date('2024-01-20'),
          assignee: 'John Doe'
        },
        {
          id: '2',
          title: 'Implement task service',
          description: 'Build the core task management service with signals',
          status: 'in-progress',
          priority: 'high',
          createdAt: new Date('2024-01-18'),
          dueDate: new Date('2024-01-25'),
          assignee: null
        },
        {
          id: '3',
          title: 'Create task list component',
          description: 'Build reusable task list with filtering',
          status: 'todo',
          priority: 'medium',
          createdAt: new Date('2024-01-20'),
          dueDate: null,
          assignee: 'Jane Smith'
        }
    ];

    this.tasksSignal.set(mockTasks);
  }
}
