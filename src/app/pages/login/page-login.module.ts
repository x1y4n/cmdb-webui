import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { CmdbService }  from '../../core/service/cmdb-service.service';
import { PageLoginRoutingModule } from './page-login.routing.module';

import { ZorkLoginModule } from '../../core/login/zork-login.module';
import { PageloginComponent } from './component/page-login.component';

@NgModule({
    imports: [ CommonModule, FormsModule, PageLoginRoutingModule, ZorkLoginModule ],
    exports: [ PageloginComponent ],
    declarations: [ PageloginComponent ],
    providers: [ CmdbService ],
})
export class PageLoginModule { }
