import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { FileUploadModule } from "ng2-file-upload";
import { MultiselectComponent } from './component/multiselect.compontent';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module'
import { DynamicModule } from '../dynamic/dynamic.module'

@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, FileUploadModule, ZorkTopoModule, DynamicModule],
    exports: [MultiselectComponent],
    declarations: [MultiselectComponent],
    providers: [CmdbService],
})
export class MultiselectModule { }