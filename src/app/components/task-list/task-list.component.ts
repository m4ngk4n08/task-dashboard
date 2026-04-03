import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskCardComponent } from '../task-card/task-card.component';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  imports: [TaskCardComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskListComponent {
  protected readonly service = inject(TaskService);

  handleStatusChange(taskId: string, status: string): void{
    this.service.updateTaskStatus(taskId, status as any);
  }

  handleDelete(taskId: string): void {
    if(confirm('Are you sure you want to delete this task?')) {
      this.service.deleteTask(taskId);
    }
  }
}
