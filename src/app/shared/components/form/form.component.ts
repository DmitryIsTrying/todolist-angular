import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

// ошибка - затаскивать конкретную форму тудулиста в shared form

@Component({
  selector: 'tdl-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css'],
})
export class FormComponent {
  todoForm = new FormGroup({
    title: new FormControl('', [
      Validators.required,
      Validators.maxLength(99),
      Validators.minLength(3),
    ]),
  });

  // inputText = '';

  @Input() btnHolder!: string;
  @Input() inputHolder!: string;
  @Output() formCallback = new EventEmitter<string>();
  formSubmit() {
    if (this.todoForm.invalid) return;
    // additional logic
    // this.formCallback.emit(this.inputText);

    this.formCallback.emit(this.todoForm.get('title')?.value ?? '');
    const controlTitleRef = this.todoForm.get('title');
    if (!controlTitleRef) return;
    controlTitleRef.setValue('');
    controlTitleRef.markAsUntouched();
  }
}
