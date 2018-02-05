import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { MultipleSearchComponent } from './component/multiple-search.component'
import { SingleSearchComponent } from './component/single-search.component'
import { ContextSearchMenuComponent } from './component/context-searchmenu.component'
@NgModule({
    imports: [CommonModule, FormsModule],
    exports: [MultipleSearchComponent, SingleSearchComponent, ContextSearchMenuComponent],
    declarations: [MultipleSearchComponent, SingleSearchComponent, ContextSearchMenuComponent],
    providers: [],
})
export class CmdbDropDownModule {

}
