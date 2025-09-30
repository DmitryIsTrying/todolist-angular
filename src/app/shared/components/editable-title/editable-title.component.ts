import {
  AfterViewChecked,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'tdl-editable-title',
  templateUrl: './editable-title.component.html',
  styleUrls: ['./editable-title.component.css'],
})
export class EditableTitleComponent implements AfterViewChecked {
  @ViewChild('editableInput', { static: false }) editableInput?: ElementRef<HTMLInputElement>;
  @Input() title!: string;
  @Output() changedEvent = new EventEmitter<string>();

  editableMode = false;

  private needChangeMode = false;
  private prevTitle = '';

  ngAfterViewChecked() {
    if (this.needChangeMode) {
      this.needChangeMode = false;
      this.editableInput?.nativeElement.focus();
    }
  }

  changeModeHandler() {
    if (!this.editableMode) {
      this.prevTitle = this.title;
    }
    this.editableMode = !this.editableMode;
    this.needChangeMode = true;
  }

  finishTitleChange() {
    const len = this.title.length;
    if (len >= 3 && len < 100) {
      this.changeModeHandler();

      if (this.prevTitle !== this.title) {
        this.changedEvent.emit(this.title);
      }
    }
  }
}
