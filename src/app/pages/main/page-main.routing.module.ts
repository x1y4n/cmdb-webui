import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { pageMainRoutes } from './page-main.routes';
import { PageMainModule } from '../main/page-main.module';

@NgModule({
    imports: [ RouterModule.forRoot(pageMainRoutes) ],
    exports: [ RouterModule ],
    declarations: [],
    providers: []
})
export class PageMainRoutingModule { }
