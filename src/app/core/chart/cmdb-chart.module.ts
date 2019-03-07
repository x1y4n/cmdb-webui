import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'
import { CmdbGuageComponent } from './component/Cmdb-guage.component'
import { CmdbPieChartComponent } from './component/Cmdb-pie-chart.component'
import { CmdbFullPieChartComponent } from './component/cmdb-fullpie-chart.component';
import { CmdbFontPieChartComponent } from './component/cmdb-fontpie-chart.component';
import { CmdbService } from '../service/cmdb-service.service';
import { CmdbLineComponent } from './component/cmdb-line-chart.component'
import { CmdbDashboardComponent } from './component/cmdb-dashboard.component'

@NgModule({
    imports: [CommonModule],
    declarations: [CmdbGuageComponent, CmdbPieChartComponent, CmdbFullPieChartComponent, CmdbFontPieChartComponent,CmdbLineComponent, CmdbDashboardComponent],
    providers: [CmdbService],
    exports: [CmdbGuageComponent, CmdbPieChartComponent, CmdbFullPieChartComponent,CmdbFontPieChartComponent, CmdbLineComponent, CmdbDashboardComponent]
})
export class CmdbChartModule {

}