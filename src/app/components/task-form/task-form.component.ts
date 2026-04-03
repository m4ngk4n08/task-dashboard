import { ChangeDetectionStrategy, Component, inject, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateTaskInput, Priority } from '../../core/types/task';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);
  readonly taskCreated = output<CreateTaskInput>();

  taskForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    priority: ['medium' as Priority],
    dueDate: [''],
  });

  get titleControl() {
    return this.taskForm.controls.title;
  }
  

  onsubmit(): void {
    if(this.taskForm.valid) {
      const formValue = this.taskForm.getRawValue();
      this.taskCreated.emit({
        title: formValue.title,
        description: formValue.description,
        priority: formValue.priority,
        status: 'todo',
        dueDate: formValue.dueDate ? new Date(formValue.dueDate) : null,
        assignee: null,
      });
      this.taskForm.reset({
        title:'',
        description: '',
        priority: 'medium',
        dueDate: '',
      })
    }
  }
}