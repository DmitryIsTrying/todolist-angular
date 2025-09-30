import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from 'src/app/app-routing.module';
import { AuthModule } from 'src/app/auth/auth.module';
import { CoreModule } from 'src/app/core/core.module';
import { TodosModule } from 'src/app/todos/todos.module';
import { AppComponent } from './app.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, HttpClientModule, AppRoutingModule, AuthModule, TodosModule, CoreModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
