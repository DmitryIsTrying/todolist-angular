import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { TuiIslandModule } from '@taiga-ui/kit';
import { LogoutComponent } from 'src/app/auth/components/logout/logout.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { TodosService } from 'src/app/todos/services/todos.service';
import { TaskComponent } from './components/task/task.component';
import { TodoComponent } from './components/todo/todo.component';
import { TodosComponent } from './components/todos/todos.component';
import { TodosRoutingModule } from './todos-routing.module';

@NgModule({
  declarations: [TodosComponent, TodoComponent, TaskComponent],
  imports: [
    CommonModule,
    TodosRoutingModule,
    SharedModule,
    FormsModule,
    TuiIslandModule,
    LogoutComponent,
  ],
  providers: [TodosService],
})
export class TodosModule {}
