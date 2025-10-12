import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AppState, GlobalLoaderService } from 'src/app/shared/services/global-loader.service';

@Injectable()
export class GlobalLoaderInterceptor implements HttpInterceptor {
  glService = inject(GlobalLoaderService);

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.glService.setMode(AppState.LOADING);

    return next.handle(request).pipe(
      tap({
        next: event => {
          if (event instanceof HttpResponse) {
            this.glService.setMode(AppState.WORKING);
          }
        },
        error: () => {
          this.glService.setMode(AppState.WORKING);
        },
      })
    );
  }
}
