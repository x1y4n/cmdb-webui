import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { TopoEditComponent } from '../topoedit/component/topo-edit.component';
import { CmdbService } from '../../core/service/cmdb-service.service';


@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule],
    exports: [TopoEditComponent],
    declarations: [TopoEditComponent],
    providers: [CmdbService],
})
export class TopoEditModule { }
