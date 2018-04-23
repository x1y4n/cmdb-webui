import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbRelaNavComponent } from './component/cmdb-rela-nav.component'
import { CmdbRelaComponent } from './component/cmdb-rela.component'
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module'
import { RelaService } from './rela-service.service';



@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule],
    exports: [CmdbRelaNavComponent, CmdbRelaComponent],
    declarations: [CmdbRelaNavComponent, CmdbRelaComponent],
    providers: [CmdbService, RelaService]
})
export class CmdbRelaModule { }