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
    indicator:any

    ngOnInit() {
        if(this.topoGraphSelected.ConsumeGraphID){
            this.id = this.topoGraphSelected.ConsumeGraphID;
        }else{
            //此id需要根据已有拓扑图最大ID顺序编号
            this.id = 111111111;
        }
        console.log("this.id ="+this.id);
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
                    topoGraphSelected: this.topoGraphSelected.TopologyJson,//拓扑图信息
                    
                };
                this.topologyEditor.init(params);
            }
    }
}