import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormComponent } from './components/form/form.component';
import { SharedRoutingModule } from './shared-routing.module';
import { EditableTitleComponent } from './components/editable-title/editable-title.component';

@NgModule({
  declarations: [FormComponent, EditableTitleComponent],
  imports: [CommonModule, SharedRoutingModule, FormsModule, ReactiveFormsModule],
  exports: [FormComponent, EditableTitleComponent],
})
export class SharedModule {}
