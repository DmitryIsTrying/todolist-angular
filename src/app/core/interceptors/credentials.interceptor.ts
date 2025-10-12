import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { TokenService } from 'src/app/auth/services/token.service';
import { environment } from 'src/environments/environment';

@Injectable()
export class CredentialsInterceptor implements HttpInterceptor {
  tokenService = inject(TokenService);

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    request = request.clone({
      setHeaders: {
        'api-key': environment.apiKey,
        authorization: `Bearer ${this.tokenService.token}`,
      },
    });
    return next.handle(request);
  }
}
