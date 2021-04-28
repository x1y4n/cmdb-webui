
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TopoMainComponent } from './component/topo-main.component';
import { ZorkPagingModule } from '../../core/paging/zork-paging.module';
import { ZorkTopoModule } from '../../core/topology/zork-topo.module';
import { RouterModule } from '@angular/router';
import { HttpModule } from '@angular/http';
import { referRelationshipComponent } from './component/refer-relationship.component';
import { reModuleName } from './rename.pipe'
import { relationTree } from './component/relation-tree.component'
import { reportTableView} from './component/reportTableView.component';
import { CmdbChartModule } from '../../core/chart/cmdb-chart.module';
import { NgZorroAntdModule } from 'ng-zorro-antd';
// 新版报表中心内容
import { reportCenterTableView } from './component/reportCenterTableView.component'

// import { DragDirective } from './drag.directive';

@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule, ZorkPagingModule, ZorkTopoModule,CmdbChartModule,NgZorroAntdModule],
    exports: [TopoMainComponent, referRelationshipComponent, relationTree,reportTableView, reportCenterTableView],
    // declarations: [TopoMainComponent, referRelationshipComponent, reModuleName, relationTree, DragDirective],
    declarations: [TopoMainComponent, referRelationshipComponent, reModuleName, relationTree,reportTableView, reportCenterTableView],
    providers: []
})
export class CmdbConsumeModule { }
