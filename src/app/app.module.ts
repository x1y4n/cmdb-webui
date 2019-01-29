import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { HttpModule, JsonpModule } from '@angular/http';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FileUploadModule } from 'ng2-file-upload';
import { PageMainModule } from './pages/main/page-main.module';
import { CmdbLoginModule } from './core/login/cmdb-login.module';
import { CmdbElementsModule } from './core/elements/cmdb-elements.module';
import { CmdbModuleModule } from './pages/business/cmdb-module.module';
import { CmdbRelaModule } from './pages/relation/cmdb-rela.module'
import { CmdbIconModule } from './pages/icon/cmdb-icon.module';
import { DynamicModule } from './core/dynamic/dynamic.module'
import { CmdbConsumeModule } from './pages/consume/topo-main.module';
import { CmdbMaintainModule } from './pages/maintain/cmdb-maintain.module';
import { CmdbTableModule } from './core/table/cmdb-table.module'
import { CmdbChartModule } from './core/chart/cmdb-chart.module'
import { MultiselectModule } from './core/multiselect/multiselect.module'
import { CmdbMultiSelectModule } from './core/cmdbmultiselect/cmdb-multiselect.module'
import { TimelineModule } from './core/timeline/timeline.module'
import { SelTableModule } from './core/selTable/sel-table.module'
import { CmdbTreeModule } from './core/tree/cmdb-tree.module'
import { CmdbMaintainTreeModule } from './core/maintainTree/cmdb-maintaintree.module'
import { SimpleNavtModule } from './core/simpNav/simple-nav.module'
import { SearchPipeModule } from './core/pipe/cmdb-filter.module'
import { CmdbDropDownModule } from './core/dropdown/dropdown.module'
import { CmdbInstanceModifyModule } from './pages/modifyinstance/cmdb-instance-modify.module'
import { CmdbFrontPageModule } from './pages/frontpage/cmdb-frontpage.module'
import { CmdbAutoModule } from './pages/autocheck/cmdb-autocheck.module'
import { CmdbStepModule } from './core/step/cmdb-step.module'
import { CodeMirrorModule } from './core/codeMirror/codeMirror.module'
import { CronModule } from './core/cron/cron.module'
import { PublicModule } from './pages/public/public.module'
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations'

// import { PermissionGuard } from './pages/main/permissionGuard'






@NgModule({
    imports: [
        BrowserModule,
        CmdbElementsModule,
        HttpModule,
        JsonpModule,
        FileUploadModule,
        PageMainModule,
        CmdbLoginModule,
        CmdbModuleModule,
        CmdbRelaModule,
        CmdbIconModule,
        DynamicModule,
        CmdbTableModule,
        CmdbChartModule,
        MultiselectModule,
        CmdbMultiSelectModule,
        TimelineModule,
        CmdbConsumeModule,
        CmdbMaintainModule,
        CmdbTreeModule,
        CmdbMaintainTreeModule,
        SimpleNavtModule,
        SelTableModule,
        SearchPipeModule,
        CmdbDropDownModule,
        CmdbInstanceModifyModule,
        CmdbFrontPageModule,
        CmdbAutoModule,
        AppRoutingModule,
        CmdbStepModule,
        CodeMirrorModule,
        CronModule,
        PublicModule,
        // BrowserAnimationsModule
    ],
    declarations: [AppComponent],
    providers: [Title, { provide: LocationStrategy, useClass: HashLocationStrategy }],
    bootstrap: [AppComponent]
})
export class AppModule {

}