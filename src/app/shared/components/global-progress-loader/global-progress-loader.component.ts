import { Component, inject, OnInit } from '@angular/core';
import { debounceTime } from 'rxjs';
import { AppState, GlobalLoaderService } from 'src/app/shared/services/global-loader.service';

@Component({
  selector: 'tdl-global-progress-loader',
  templateUrl: './global-progress-loader.component.html',
  styleUrls: ['./global-progress-loader.component.css'],
})
export class GlobalProgressLoaderComponent implements OnInit {
  globalLoaderService = inject(GlobalLoaderService);
  private _showLoader = false;

  ngOnInit() {
    this.globalLoaderService.mode$.pipe(debounceTime(100)).subscribe(mode => {
      this._showLoader = mode === AppState.LOADING;
    });
  }

  get showLoader(): number | undefined {
    return this._showLoader ? undefined : 0;
  }
}
