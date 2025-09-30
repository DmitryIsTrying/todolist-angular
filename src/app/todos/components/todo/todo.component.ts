import { Component, Input, OnInit, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { TaskService } from 'src/app/todos/services/task.service';
import { TodosService } from 'src/app/todos/services/todos.service';
import { Task, Todo } from './../../models/index';

@Component({
  selector: 'tdl-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css'],
  providers: [TaskService],
})
export class TodoComponent implements OnInit {
  taskService = inject(TaskService);
  todosService = inject(TodosService);

  tasks$!: Observable<Task[]>;

  @Input() todo!: Todo;

  newTaskTitle = '';

  ngOnInit() {
    this.taskService.getTasksByTodoId(this.todo.id);
    this.tasks$ = this.taskService.tasks$;
  }

  deleteTodoHandler(id: string) {
    this.todosService.deleteTodolist(id);
  }

  changeTodoTitle(todoId: string, newTitle: string) {
    this.todosService.changeTodoTitle({ id: todoId, title: newTitle });
  }

  createTask() {
    this.taskService.createTask({ title: this.newTaskTitle, todoId: this.todo.id });
    this.newTaskTitle = '';
  }

  taskTrackBy(_: number, task: Task): string {
    return task.id;
  }
}
