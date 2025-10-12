import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export enum AppState {
  LOADING = 'loading',
  WORKING = 'working',
  // мб добавлять разные состояния нашего приложения и по-разному реагировать на них
}

@Injectable({
  providedIn: 'root',
})
export class GlobalLoaderService {
  mode$ = new BehaviorSubject<AppState>(AppState.WORKING);

  setMode(value: AppState) {
    const currentValue = this.mode$.value;

    if (currentValue !== value) {
      this.mode$.next(value);
    }
  }
}
