import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { PublicComponent } from './component/public.component'
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { keysPipe } from './public.pipe'




@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule],
    exports: [PublicComponent],
    declarations: [PublicComponent, keysPipe],
    providers: [CmdbService]
})
export class PublicModule { }