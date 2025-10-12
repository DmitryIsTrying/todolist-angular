import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'tdl-filter-nav',
  templateUrl: './filter-nav.component.html',
  styleUrls: ['./filter-nav.component.css'],
})
export class FilterNavComponent {
  @Input() btnTitles!: string[];
  @Input() defaultActiveBtnInx: number = 0;
  @Output() changeActiveBtnEvent = new EventEmitter<string>();

  get activeBtnIndex() {
    if (this.defaultActiveBtnInx > this.btnTitles.length || this.defaultActiveBtnInx < 0) return 0;
    return this.defaultActiveBtnInx;
  }

  trackByBtns(_: number, title: string) {
    return title;
  }

  isActiveBtn(currentInx: number) {
    return currentInx === this.activeBtnIndex;
  }

  changeActiveBtn(inx: number) {
    this.defaultActiveBtnInx = inx;
    this.changeActiveBtnEvent.emit(this.btnTitles[inx]);
  }
}
