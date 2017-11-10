import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { SelectInputComponent } from './component/select-input.component';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module'
import { CmdbTabselectorModule } from '../../core/tabselector/cmdb-tabselector.module'
import { MultiselectModule } from '../../core/multiselect/multiselect.module'


@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, FileUploadModule, ZorkTopoModule, CmdbTabselectorModule, MultiselectModule],
    exports: [SelectInputComponent],
    declarations: [SelectInputComponent],
    providers: [CmdbService],
})
export class SelectInputModule { }