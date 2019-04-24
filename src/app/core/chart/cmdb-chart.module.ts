import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'
import { CmdbGuageComponent } from './component/Cmdb-guage.component'
import { CmdbPieChartComponent } from './component/Cmdb-pie-chart.component'
import { CmdbFullPieChartComponent } from './component/cmdb-fullpie-chart.component';
import { CmdbFontPieChartComponent } from './component/cmdb-fontpie-chart.component';
import { CmdbService } from '../service/cmdb-service.service';
import { CmdbLineComponent } from './component/cmdb-line-chart.component'
import { CmdbDashboardComponent } from './component/cmdb-dashboard.component'
import { CmdbWaterMarkComponent} from './component/cmdb-watermark.component'

@NgModule({
    imports: [CommonModule],
    declarations: [CmdbGuageComponent, CmdbPieChartComponent, CmdbFullPieChartComponent, CmdbFontPieChartComponent,CmdbLineComponent, CmdbDashboardComponent, CmdbWaterMarkComponent],
    providers: [CmdbService],
    exports: [CmdbGuageComponent, CmdbPieChartComponent, CmdbFullPieChartComponent,CmdbFontPieChartComponent, CmdbLineComponent, CmdbDashboardComponent, CmdbWaterMarkComponent]
})
export class CmdbChartModule {

}