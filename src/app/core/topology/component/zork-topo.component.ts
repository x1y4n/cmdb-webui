import { Component, AfterViewInit, OnInit, Input, OnChanges, SimpleChanges } from '@angular/core';
// import { GUIDGenerator } from '../../common/guid.generator'
declare var config:any;
declare var TopologyEditor: any;
@Component({
    
    selector: 'zork-topo',
    templateUrl: `./../view/zork-topo.html`
})

export class ZorkTopoComponent implements OnInit {
    @Input()
    type: string;
    id: any;
    @Input()
    getTradeTopoUrl: string;
    data: any = {}
    topologyEditor = new TopologyEditor()

    @Input()
    topoGraphSelected: any;

    @Input()
    moduleOrInstance:string;

    @Input()
    indicator:any

    ngOnInit() {
        console.log("22222")
        if('instance'==this.moduleOrInstance&&this.topoGraphSelected.consumeGraphID){
            this.id = this.topoGraphSelected.consumeGraphID;
        }
        if('module'==this.moduleOrInstance && null != this.topoGraphSelected){
            this.id = 'moduleRelationshipDiv';
        }
    }

    ngAfterViewInit() {
            if (document.getElementById(this.id) != null) {
                let element = document.getElementById(this.id)
                let childNodes = element.childNodes
                if (childNodes != null && childNodes.length > 0) {
                    element.removeChild(element.childNodes[0])
                }
                var params = {
                    divId: this.id,  //承载页面的Div id
                    viewType:this.type,//显示页面的类型，small，view，edit,new
                    topoGraphSelected: this.topoGraphSelected.topologyJson,//拓扑图信息
                    moduleOrInstance:this.moduleOrInstance,
                    
                };
                this.topologyEditor.init(params);
            }
    }
}