import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { CmdbService }  from '../../core/service/cmdb-service.service';
import { PageLoginRoutingModule } from './page-login.routing.module';

import { CmdbLoginModule } from '../../core/login/cmdb-login.module';
import { PageloginComponent } from './component/page-login.component';

@NgModule({
    imports: [ CommonModule, FormsModule, PageLoginRoutingModule, CmdbLoginModule ],
    exports: [ PageloginComponent ],
    declarations: [ PageloginComponent ],
    providers: [ CmdbService ],
})
export class PageLoginModule { }
