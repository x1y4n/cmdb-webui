import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { CmdbModuleComponent } from './component/cmdb-module.component';
import { CmdbModuleNavComponent } from './component/cmdb-module-nav.component';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module'


@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, FileUploadModule, ZorkTopoModule],
    exports: [CmdbModuleNavComponent, CmdbModuleComponent],
    declarations: [CmdbModuleNavComponent, CmdbModuleComponent],
    providers: [CmdbService],
})
export class CmdbModuleModule { }
