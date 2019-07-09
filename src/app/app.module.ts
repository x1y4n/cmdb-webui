import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { HttpModule, JsonpModule } from '@angular/http';
import { LocationStrategy, HashLocationStrategy } from '@angular/common';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PublicModule } from './pages/public/public.module'

@NgModule({
    imports: [
        BrowserModule,
        HttpModule,
        JsonpModule,
        AppRoutingModule,
        PublicModule,
        // BrowserAnimationsModule
    ],
    declarations: [AppComponent],
    providers: [Title, { provide: LocationStrategy, useClass: HashLocationStrategy }],
    bootstrap: [AppComponent]
})
export class AppModule {

}