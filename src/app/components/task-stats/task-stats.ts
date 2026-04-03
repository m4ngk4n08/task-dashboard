import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-task-stats',
  imports: [DecimalPipe],
  templateUrl: './task-stats.html',
  styleUrl: './task-stats.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskStatsComponent {
  protected readonly service = inject(TaskService);

  getCircumference(): number {
    const radius = 45; // Circle radius
    return 2 * Math.PI * radius;
  }

  getOffset(percent: number): number {
    const circumference = this.getCircumference();
    return circumference - (percent / 100 * circumference);
  }
}
