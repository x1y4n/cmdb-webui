import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbTabselectorComponent } from './component/cmdb-tabselector.component'
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module'


@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule],
    exports: [CmdbTabselectorComponent],
    declarations: [CmdbTabselectorComponent],
    providers: [CmdbService],
})
export class CmdbTabselectorModule { }