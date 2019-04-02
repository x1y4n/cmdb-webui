import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbInstanceModifyComponent } from './component/cmdb-instance-modify.component'
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { MultiselectModule } from '../../core/multiselect/multiselect.module';
import { SelTableModule } from '../../core/selTable/sel-table.module';
import { CmdbDropDownModule } from '../../core/dropdown/dropdown.module'
import { TimelineModule } from '../../core/timeline/timeline.module'

@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, MultiselectModule, SelTableModule, CmdbDropDownModule,TimelineModule],
    exports: [CmdbInstanceModifyComponent],
    declarations: [CmdbInstanceModifyComponent],
    providers: [CmdbService],
})
export class CmdbInstanceModifyModule { }