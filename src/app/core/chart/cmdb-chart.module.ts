import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'
import { CmdbGuageComponent } from './component/Cmdb-guage.component'
import { CmdbPieChartComponent } from './component/Cmdb-pie-chart.component'
import { CmdbFullPieChartComponent } from './component/cmdb-fullpie-chart.component';
import { CmdbService } from '../service/cmdb-service.service';

@NgModule({
    imports: [CommonModule],
    declarations: [CmdbGuageComponent, CmdbPieChartComponent, CmdbFullPieChartComponent],
    providers: [CmdbService],
    exports: [CmdbGuageComponent, CmdbPieChartComponent, CmdbFullPieChartComponent]
})
export class CmdbChartModule {

}