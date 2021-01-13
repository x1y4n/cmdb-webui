import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { NgZorroAntdModule } from 'ng-zorro-antd';
import { MultipleSearchComponent } from './component/multiple-search.component'
import { SingleSearchComponent } from './component/single-search.component'
import { ContextSearchMenuComponent } from './component/context-searchmenu.component'
import { SingleSearchTwoComponent } from './component/single-search-two.component'
import { groupSelectComponent } from './component/group-select.component';
import {SingleSelectComponent} from './component/single-select.component'
import {SingleSelect1Component} from './component/single-select1.component'
@NgModule({
    imports: [CommonModule, FormsModule, NgZorroAntdModule],
    exports: [MultipleSearchComponent, SingleSearchComponent, ContextSearchMenuComponent, SingleSearchTwoComponent, groupSelectComponent,SingleSelectComponent,SingleSelect1Component],
    declarations: [MultipleSearchComponent, SingleSearchComponent, ContextSearchMenuComponent, SingleSearchTwoComponent,groupSelectComponent,SingleSelectComponent,SingleSelect1Component],
    providers: [],
})
export class CmdbDropDownModule {

}
