import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'
import { CmdbModuleComponent} from './component/cmdb-module.component'
import { CmdbModuleNavComponent } from './component/cmdb-module-nav.component';
import { CmdbService } from '../../core/service/cmdb-service.service';


@NgModule({
    imports: [ CommonModule, RouterModule ],
    exports: [ CmdbModuleNavComponent, CmdbModuleComponent ],
    declarations: [ CmdbModuleNavComponent,CmdbModuleComponent ],
    providers: [ CmdbService ],
})
export class CmdbModuleModule { }
