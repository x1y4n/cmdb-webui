import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { CmdbMaintainComponent } from './component/cmdb-maintain.component'
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { CmdbTableModule } from '../../core/table/cmdb-table.module';
import { CmdbChartModule } from '../../core/chart/cmdb-chart.module';
import { CmdbMaintainTreeModule } from '../../core/maintainTree/cmdb-maintaintree.module'
import { MultiselectModule } from '../../core/multiselect/multiselect.module';
import { CmdbMultiSelectModule } from '../../core/cmdbmultiselect/cmdb-multiselect.module';
import { CmdbMaintainContentComponent } from './component/cmdb-maintain-content.component';
import { CmdbMaintainAutofindComponent } from './component/cmdb-maintain-autofind.component';
import { CmdbDropDownModule } from '../../core/dropdown/dropdown.module';
import { jsonParse } from "./cmdb-JSONparse.pipe"
 
@NgModule({
    imports: [CommonModule, RouterModule,FileUploadModule, FormsModule, HttpModule, ZorkPagingModule, CmdbTableModule, CmdbChartModule, MultiselectModule,CmdbMultiSelectModule, CmdbDropDownModule,CmdbMaintainTreeModule],
    exports: [CmdbMaintainComponent, CmdbMaintainContentComponent, CmdbMaintainAutofindComponent],
    declarations: [CmdbMaintainComponent, CmdbMaintainContentComponent, CmdbMaintainAutofindComponent, jsonParse],
    providers: [CmdbService],
})
export class CmdbMaintainModule { }