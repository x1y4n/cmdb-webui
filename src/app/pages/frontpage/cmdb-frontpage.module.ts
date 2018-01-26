import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbFrontPageComponent } from './component/cmdb-frontpage.component'
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { CmdbTableModule } from '../../core/table/cmdb-table.module';
import { CmdbChartModule } from '../../core/chart/cmdb-chart.module';



@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, CmdbTableModule, CmdbChartModule],
    exports: [CmdbFrontPageComponent],
    declarations: [CmdbFrontPageComponent],
    providers: [CmdbService],
})
export class CmdbFrontPageModule { }