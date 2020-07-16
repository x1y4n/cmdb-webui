import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { pageNoroleRoutes } from './page-norole.routes';


@NgModule({
    imports: [ RouterModule.forChild(pageNoroleRoutes) ],
    exports: [ RouterModule ],
    declarations: [],
    providers: []
})
export class PageNoroleRoutingModule { }
