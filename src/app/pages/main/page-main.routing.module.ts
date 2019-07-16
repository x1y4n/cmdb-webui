import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { pageMainRoutes } from './page-main.routes';


@NgModule({
    imports: [ RouterModule.forChild(pageMainRoutes) ],
    exports: [ RouterModule ],
    declarations: [],
    providers: []
})
export class PageMainRoutingModule { }
