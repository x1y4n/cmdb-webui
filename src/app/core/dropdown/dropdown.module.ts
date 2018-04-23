import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { MultipleSearchComponent } from './component/multiple-search.component'
import { SingleSearchComponent } from './component/single-search.component'
import { ContextSearchMenuComponent } from './component/context-searchmenu.component'
import { SingleSearchTwoComponent } from './component/single-search-two.component'
import { groupSelectComponent } from './component/group-select.component';
@NgModule({
    imports: [CommonModule, FormsModule],
    exports: [MultipleSearchComponent, SingleSearchComponent, ContextSearchMenuComponent, SingleSearchTwoComponent, groupSelectComponent],
    declarations: [MultipleSearchComponent, SingleSearchComponent, ContextSearchMenuComponent, SingleSearchTwoComponent,groupSelectComponent],
    providers: [],
})
export class CmdbDropDownModule {

}
