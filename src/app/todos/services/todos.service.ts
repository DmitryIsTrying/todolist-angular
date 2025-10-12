import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { BaseResponse } from 'src/app/shared/models';
import { environment } from 'src/environments/environment';
import { Todo } from './../models/index';

@Injectable()
export class TodosService {
  http = inject(HttpClient);
  todos$ = new BehaviorSubject<Todo[]>([]);

  getTodos() {
    this.http
      .get<Todo[]>(`${environment.baseUrl}todo-lists`)
      .subscribe(todos => this.todos$.next(todos));
  }

  createTodolist(title: string) {
    this.http
      .post<BaseResponse<{ item: Todo }>>(`${environment.baseUrl}todo-lists`, { title })
      .subscribe(({ data }) => this.todos$.next([data.item, ...this.todos$.getValue()]));
  }

  private filterTodos(filteredId: string) {
    return (todo: Todo) => todo.id !== filteredId;
  }

  private changeName(todoId: string, newTitle: string) {
    return (todo: Todo) => (todo.id === todoId ? { ...todo, title: newTitle } : todo);
  }

  deleteTodolist(id: string) {
    this.http
      .delete<BaseResponse>(`${environment.baseUrl}todo-lists/${id}`)
      .subscribe(() => this.todos$.next(this.todos$.getValue().filter(this.filterTodos(id))));
  }

  changeTodoTitle({ id, title }: { title: string; id: string }) {
    this.http
      .put<BaseResponse>(`${environment.baseUrl}todo-lists/${id}`, { title })
      .subscribe(() => this.todos$.next(this.todos$.getValue().map(this.changeName(id, title))));
  }
}
