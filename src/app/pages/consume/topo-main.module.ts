import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TopoMainComponent } from './component/topo-main.component';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module';
import { RouterModule } from '@angular/router';
import { HttpModule } from '@angular/http';

@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, ZorkTopoModule],
    exports: [TopoMainComponent],
    declarations: [TopoMainComponent],
    providers: []
})
export class CmdbConsumeModule { }
