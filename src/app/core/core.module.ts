import { CommonModule } from '@angular/common';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { ErrorHandleInterceptor } from 'src/app/core/interceptors/error-handle.interceptor';
import { GlobalLoaderInterceptor } from 'src/app/core/interceptors/global-loader.interceptor';
import { CredentialsInterceptor } from './interceptors/credentials.interceptor';

@NgModule({
  declarations: [],
  imports: [CommonModule],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: CredentialsInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorHandleInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: GlobalLoaderInterceptor, multi: true },
  ],
})
export class CoreModule {}
