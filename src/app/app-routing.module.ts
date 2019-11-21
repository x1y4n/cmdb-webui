import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes'
import { RouteReuseStrategy } from '@angular/router';
import { CustomReuseStrategy } from './app-routing.cache';
@NgModule({
    imports: [
        RouterModule.forRoot(routes, {onSameUrlNavigation: 'reload'})
    ],
    exports:[RouterModule],
    
  providers: [
    {provide: RouteReuseStrategy, useClass: CustomReuseStrategy}
  ]
    
})
export class AppRoutingModule {

}