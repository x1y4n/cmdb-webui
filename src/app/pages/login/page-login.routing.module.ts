import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { routes } from './page-login.routes'
@NgModule({
    imports: [  RouterModule.forChild(routes) ],
    exports: [ RouterModule ],
    declarations: [  ]
})
export class PageLoginRoutingModule {

}