import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { HttpModule, JsonpModule } from '@angular/http';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PageMainModule } from './pages/main/page-main.module';
import { ZorkLoginModule } from './core/login/zork-login.module';
import { ZorkElementsModule } from './core/elements/zork-elements.module';
import { CmdbModuleModule } from './pages/business/cmdb-module.module';



@NgModule({
    imports: [
        BrowserModule,
        ZorkElementsModule,
        HttpModule,
        JsonpModule,
        PageMainModule,
        ZorkLoginModule,
        CmdbModuleModule,
        AppRoutingModule
    ],
    declarations: [AppComponent],
    providers: [Title, { provide: LocationStrategy, useClass: HashLocationStrategy }],
    bootstrap: [AppComponent]
})
export class AppModule {

}