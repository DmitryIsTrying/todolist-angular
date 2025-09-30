import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { TodosService } from 'src/app/todos/services/todos.service';
import { TodoComponent } from './components/todo/todo.component';
import { TodosComponent } from './components/todos/todos.component';
import { TodosRoutingModule } from './todos-routing.module';
import { TaskComponent } from './components/task/task.component';

@NgModule({
  declarations: [TodosComponent, TodoComponent, TaskComponent],
  imports: [CommonModule, TodosRoutingModule, SharedModule, FormsModule],
  providers: [TodosService],
})
export class TodosModule {}
