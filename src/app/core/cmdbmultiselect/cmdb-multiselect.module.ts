import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CmdbMultiSelectComponent } from './component/cmdb-multiselect.component';

@NgModule({
    imports: [CommonModule,FormsModule, RouterModule],
    exports: [CmdbMultiSelectComponent],
    declarations: [CmdbMultiSelectComponent],
})
export class CmdbMultiSelectModule { }