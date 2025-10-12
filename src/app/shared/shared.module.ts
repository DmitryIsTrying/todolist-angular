import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TuiButtonModule } from '@taiga-ui/core';
import { TuiInputModule, TuiProgressModule } from '@taiga-ui/kit';
import { EditableTitleComponent } from './components/editable-title/editable-title.component';
import { FilterNavComponent } from './components/filter-nav/filter-nav.component';
import { FormComponent } from './components/form/form.component';
import { GlobalProgressLoaderComponent } from './components/global-progress-loader/global-progress-loader.component';
import { SharedRoutingModule } from './shared-routing.module';

@NgModule({
  declarations: [
    FormComponent,
    EditableTitleComponent,
    FilterNavComponent,
    GlobalProgressLoaderComponent,
  ],
  imports: [
    CommonModule,
    SharedRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    TuiButtonModule,
    TuiInputModule,
    TuiProgressModule,
  ],
  exports: [
    FormComponent,
    EditableTitleComponent,
    FilterNavComponent,
    GlobalProgressLoaderComponent,
  ],
})
export class SharedModule {}
