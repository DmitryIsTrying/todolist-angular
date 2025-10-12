import { Injectable } from '@angular/core';

const LS_TOKEN_KEY = 'api-token-key';

@Injectable({
  providedIn: 'root',
})
export class TokenService {
  private _token: null | string = null;

  get token() {
    let token = this._token;

    if (!token) {
      token = localStorage.getItem(LS_TOKEN_KEY);
      this._token = token;
    }

    return token;
  }

  set token(value: string | null) {
    if (!value) {
      this.clearToken();
      return;
    }
    localStorage.setItem(LS_TOKEN_KEY, value);
    this._token = value;
  }

  private clearToken() {
    this._token = null;
    localStorage.removeItem(LS_TOKEN_KEY);
  }
}
