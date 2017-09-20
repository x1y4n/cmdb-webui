import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbIconComponent } from './component/cmdb-icon.component';
import { CmdbIconNavComponent } from './component/cmdb-icon-nav.component';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module'


@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule],
    exports: [CmdbIconNavComponent, CmdbIconComponent],
    declarations: [CmdbIconNavComponent, CmdbIconComponent],
    providers: [CmdbService],
})
export class CmdbIconModule { }