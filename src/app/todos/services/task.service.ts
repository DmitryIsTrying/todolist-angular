import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { BaseResponse } from 'src/app/shared/models';
import { FilterMode, PickPartial, Task, TaskResponse } from 'src/app/todos/models';
import { environment } from 'src/environments/environment';

@Injectable()
export class TaskService {
  http = inject(HttpClient);
  tasks$ = new BehaviorSubject<Task[]>([]);

  private filterTaskById(taskId: string) {
    return (task: Task) => task.id !== taskId;
  }

  private getStatusByFilterMode(filterMode: FilterMode) {
    switch (filterMode) {
      case FilterMode.COMPLETED:
        return 1;
      case FilterMode.NOT_COMPLETED:
        return 0;
      default:
        return;
    }
  }

  filterTaskByFilterMode(tasks: Task[], filterMode: FilterMode) {
    if (filterMode === FilterMode.ALL) return tasks;
    const status = this.getStatusByFilterMode(filterMode);

    if (status === undefined) return tasks;

    return tasks.filter(task => task.status === status);
  }

  getTasksByTodoId(todoId: string) {
    this.http
      .get<TaskResponse>(`${environment.baseUrl}todo-lists/${todoId}/tasks`)
      .subscribe(({ items }) => {
        this.tasks$.next(items);
      });
  }

  createTask({ title, todoId }: { todoId: string; title: string }) {
    this.http
      .post<BaseResponse<{ item: Task }>>(`${environment.baseUrl}todo-lists/${todoId}/tasks`, {
        title,
      })
      .subscribe(({ data }) => {
        const currentTasks = this.tasks$.getValue();
        this.tasks$.next([data.item, ...currentTasks]);
      });
  }

  updateTask({ todoId, fields }: { todoId: string; fields: PickPartial<Task, 'id'> }) {
    //лучше конечно нормализовать, чтобы доставать за O(1)
    const currentFields = this.tasks$.getValue().find(task => task.id === fields.id);

    if (!currentFields) return;

    const newFields = { ...currentFields, ...fields };

    this.http
      .put<BaseResponse<{ item: Task }>>(
        `${environment.baseUrl}todo-lists/${todoId}/tasks/${fields.id}`,
        newFields
      )
      .subscribe(({ data }) => {
        const tasks = this.tasks$.getValue();
        this.tasks$.next(tasks.map(task => (task.id === fields.id ? data.item : task)));
      });
  }

  deleteTask({ taskId, todoId }: { todoId: string; taskId: string }) {
    this.http
      .delete<BaseResponse>(`${environment.baseUrl}todo-lists/${todoId}/tasks/${taskId}`)
      .subscribe(() => {
        this.tasks$.next(this.tasks$.getValue().filter(this.filterTaskById(taskId)));
      });
  }
}
