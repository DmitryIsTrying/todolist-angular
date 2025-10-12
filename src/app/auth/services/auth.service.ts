import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { finalize, map, Observable, Subject, take, tap } from 'rxjs';
import { TokenService } from 'src/app/auth/services/token.service';
import { BaseResponse } from 'src/app/shared/models';
import { environment } from 'src/environments/environment';
import { LoginPayload, User } from './../model/index';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http = inject(HttpClient);
  auth$ = new Subject<User | null>();

  tokenService = inject(TokenService);

  private _init = false;
  get init() {
    return this._init;
  }

  login(body: LoginPayload) {
    return this.http
      .post<
        BaseResponse<{
          userId: number;
          token: string;
        }>
      >(`${environment.baseUrlNetwork}auth/login`, body)
      .pipe(
        take(1),
        tap(({ data }) => {
          this.authMe();
          this.tokenService.token = data.token;
        })
      );
  }

  authMe() {
    this.http
      .get<BaseResponse<User>>(`${environment.baseUrlNetwork}auth/me`)
      .pipe(
        take(1),
        finalize(() => {
          this._init = true;
        })
      )
      .subscribe(({ data }) => this.auth$.next(data));
  }

  logout() {
    return this.http.delete<BaseResponse>(`${environment.baseUrlNetwork}auth/login`).pipe(
      take(1),
      tap(() => {
        this.tokenService.token = null;
        this.auth$.next(null);
      })
    );
  }

  get isAuth$(): Observable<boolean> {
    return this.auth$.pipe(
      take(1),
      map(res => !!res?.login)
    );
  }
}
