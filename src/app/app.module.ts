import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { HttpModule, JsonpModule } from '@angular/http';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PageMainModule } from './pages/main/page-main.module';
import { CmdbLoginModule } from './core/login/cmdb-login.module';
import { CmdbElementsModule } from './core/elements/cmdb-elements.module';
import { CmdbModuleModule } from './pages/business/cmdb-module.module';
import { CmdbRelaModule } from './pages/relation/cmdb-rela.module'



@NgModule({
    imports: [
        BrowserModule,
        CmdbElementsModule,
        HttpModule,
        JsonpModule,
        PageMainModule,
        CmdbLoginModule,
        CmdbModuleModule,
        AppRoutingModule,
        CmdbRelaModule
    ],
    declarations: [AppComponent],
    providers: [Title, { provide: LocationStrategy, useClass: HashLocationStrategy }],
    bootstrap: [AppComponent]
})
export class AppModule {

}