import { Component, inject, Input, OnInit, ViewChild } from '@angular/core';
import { NgModel } from '@angular/forms';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { TaskService } from 'src/app/todos/services/task.service';
import { TodosService } from 'src/app/todos/services/todos.service';
import { FilterMode, Task, Todo } from './../../models/index';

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
  @ViewChild('taskInput') taskInput!: NgModel;

  newTaskTitle = '';
  filterMode$ = new BehaviorSubject<FilterMode>(FilterMode.ALL);

  ngOnInit() {
    this.taskService.getTasksByTodoId(this.todo.id);
    this.tasks$ = combineLatest([this.taskService.tasks$, this.filterMode$]).pipe(
      map(([tasks, filterMode]) => this.taskService.filterTaskByFilterMode(tasks, filterMode))
    );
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
    this.taskInput.control.markAsUntouched();
  }

  changeFilterStatus(filterMode: string) {
    this.filterMode$.next(filterMode as FilterMode);
  }

  get btnTitles() {
    return Object.values(FilterMode);
  }

  taskTrackBy(_: number, task: Task): string {
    return task.id;
  }
}
