import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { MultipleSearchComponent } from './component/multiple-search.component'
import { SingleSearchComponent } from './component/single-search.component'
@NgModule({
    imports: [CommonModule, FormsModule],
    exports: [MultipleSearchComponent, SingleSearchComponent],
    declarations: [MultipleSearchComponent, SingleSearchComponent],
    providers: [],
})
export class CmdbDropDownModule {

}
