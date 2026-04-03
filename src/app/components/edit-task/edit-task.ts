import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-edit-task',
  imports: [],
  templateUrl: './edit-task.html',
  styleUrl: './edit-task.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EditTask {
  private readonly service = inject(TaskService);
}
