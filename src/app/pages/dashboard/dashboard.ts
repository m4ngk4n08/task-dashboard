import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskListComponent } from '../../components/task-list/task-list.component';
import { TaskFormComponent } from '../../components/task-form/task-form.component';
import { TaskService } from '../../services/task.service';
import { TaskStatus } from '../../core/types/task';
import { DecimalPipe } from '@angular/common';
import { TaskStatsComponent } from '../../components/task-stats/task-stats';

@Component({
  selector: 'app-dashboard',
  imports: [TaskListComponent, TaskFormComponent, TaskStatsComponent, DecimalPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dashboard {
  protected readonly service = inject(TaskService);

  handleFilterChange(status: string): void {
    this.service.setFilterStatus(status === '' ? null : status as TaskStatus);
  }

  handleSearchChange(query: string): void {
    this.service.setSearchQuery(query);
  }

  handleTaskCreated(task: any): void {
    this.service.addTask(task);
  }
}
