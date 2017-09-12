import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZorkTopoComponent } from './component/zork-topo.component'


@NgModule({
    imports: [ CommonModule ],
    declarations: [ ZorkTopoComponent ],
    providers:[],
    exports: [ ZorkTopoComponent ]
})
export class ZorkTopoModule {

}