import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { SearchPipeModule } from '../../core/pipe/cmdb-filter.module'
import { CmdbDropDownModule } from '../../core/dropdown/dropdown.module'
import { AutoFrontPageComponent } from './component/auto-frontpage.component'
import { AutoHistoryPageComponent } from './component/auto-historypage.component'
import { AutoMachineDetailComponent } from './component/auto-machine-detail.component'
import { AutoMainPageComponent } from './component/auto-mainpage.component'
import { AutoFrontDetailComponent } from './component/auto-front-detail.component'
import { AutoParamsInputComponent } from './component/auto-params-input.component'
import { CmdbStepModule } from '../../core/step/cmdb-step.module'
import { CodeMirrorModule } from '../../core/codeMirror/codeMirror.module'
import { CmdbTableModule } from '../../core/table/cmdb-table.module'
import { AutoInsideDetailComponent } from './component/auto-inside-detail.component'
import { CronModule } from '../../core/cron/cron.module'
import { AutoService } from './auto-service.service'

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        FormsModule,
        HttpModule,
        ZorkPagingModule,
        SearchPipeModule,
        CmdbStepModule,
        CodeMirrorModule,
        CmdbTableModule,
        CronModule,
        CmdbDropDownModule
    ],
    exports: [AutoFrontPageComponent,
        AutoParamsInputComponent,
        AutoHistoryPageComponent,
        AutoMachineDetailComponent,
        AutoMainPageComponent,
        AutoFrontDetailComponent,
        AutoInsideDetailComponent
    ],
    declarations: [
        AutoFrontPageComponent,
        AutoHistoryPageComponent,
        AutoMachineDetailComponent,
        AutoMainPageComponent,
        AutoFrontDetailComponent,
        AutoParamsInputComponent,
        AutoInsideDetailComponent
    ],
    providers: [CmdbService, AutoService],
})
export class CmdbAutoModule { }