import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { CmdbFrontPageComponent } from './component/cmdb-frontpage.component'
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { CmdbTableModule } from '../../core/table/cmdb-table.module';
import { CmdbChartModule } from '../../core/chart/cmdb-chart.module';
import { CmdbFrontPageRoutingModule } from './cmdb-frontpage-routing.module';


@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        ZorkPagingModule,
        CmdbTableModule,
        CmdbChartModule,
        CmdbFrontPageRoutingModule
    ],
    declarations: [CmdbFrontPageComponent],
    providers: [CmdbService],
})
export class CmdbFrontPageModule { }