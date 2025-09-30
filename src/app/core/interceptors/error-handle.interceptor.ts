import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable()
export class ErrorHandleInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request);
    // .pipe(
    //   tap(event => {
    //     console.log('🔄 Interceptor:', {
    //       method: request.method,
    //       url: request.url,
    //       eventType: event.type,
    //     });
    //   })
    // );
  }
}
