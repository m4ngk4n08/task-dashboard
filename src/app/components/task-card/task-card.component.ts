import { DatePipe, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { Task, TaskStatus } from '../../core/types/task';
import { TaskService } from '../../services/task.service';


@Component({
  selector: 'app-task-card',
  imports: [DatePipe, NgOptimizedImage],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskCardComponent {
  readonly service = inject(TaskService);

  // Inputs using signal-based API
  readonly task = input.required<Task>();

  // Outputs for parent communication
  readonly statusChange = output<TaskStatus>();
  readonly delete = output<string>();
  readonly edit = output<string>();
}
