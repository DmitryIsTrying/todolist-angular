import { Component, inject, Input } from '@angular/core';
import { StatusChecked, Task } from 'src/app/todos/models';
import { TaskService } from 'src/app/todos/services/task.service';

@Component({
  selector: 'tdl-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css'],
})
export class TaskComponent {
  @Input() task!: Task;
  taskService = inject(TaskService);

  get checked() {
    return this.task.status === StatusChecked.COMPLETED;
  }

  set checked(isChecked: boolean) {
    this.taskService.updateTask({
      todoId: this.task.todoListId,
      fields: { id: this.task.id, status: this.getNextCheckedStatus(isChecked) },
    });
  }

  private getNextCheckedStatus(currentChecked: boolean) {
    switch (currentChecked) {
      case true: {
        return StatusChecked.COMPLETED;
      }
      case false: {
        return StatusChecked.NOT_COMPLETED;
      }

      default: {
        const neverValue: never = currentChecked;

        throw Error(`Обработаны не все значения, ${neverValue}`);
      }
    }
  }

  deleteTask() {
    this.taskService.deleteTask({ taskId: this.task.id, todoId: this.task.todoListId });
  }

  changeTaskTitle(newTitle: string) {
    this.taskService.updateTask({
      todoId: this.task.todoListId,
      fields: { id: this.task.id, title: newTitle },
    });
  }
}
