import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { TodosService } from 'src/app/todos/services/todos.service';
import { Todo } from './../../models/index';

@Component({
  selector: 'tdl-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.css'],
})
export class TodosComponent implements OnInit {
  todosService = inject(TodosService);
  todos$?: Observable<Todo[]>;

  ngOnInit(): void {
    this.todos$ = this.todosService.todos$;
    this.todosService.getTodos();
  }

  todosTrackBy(_: number, todo: Todo): string {
    return todo.id;
  }

  createTodolist(todolistTitle: string) {
    this.todosService.createTodolist(todolistTitle);
  }
}
