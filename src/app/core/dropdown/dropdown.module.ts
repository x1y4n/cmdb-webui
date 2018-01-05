import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { MultipleSearchComponent } from './component/multiple-search.component'
@NgModule({
    imports: [CommonModule, FormsModule],
    exports: [MultipleSearchComponent],
    declarations: [MultipleSearchComponent],
    providers: [],
})
export class CmdbDropDownModule {

}
