import { Component, AfterViewInit, OnInit, Input,Output,EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
// import { GUIDGenerator } from '../../common/guid.generator'
declare var config:any;
declare var TopologyEditor: any;
declare var $: any;
@Component({
    
    selector: 'zork-topo',
    templateUrl: `./../view/zork-topo.html`
})

export class ZorkTopoComponent implements OnInit {
    @Output() event = new EventEmitter();

    @Output()
    getWidth = new EventEmitter();

    private selectedModuleID:any;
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
    indicator:any;

    @Input()
    bgColor:Array<string>;
    i:number;


    @Input()
    labelStr: string;
    
        
    


    ngOnInit() {
        if('instance' == this.moduleOrInstance && this.topoGraphSelected.consumeGraphID){
            this.id = this.topoGraphSelected.consumeGraphID;
        }
        if(('module' == this.moduleOrInstance || 'viewInstance' == this.moduleOrInstance) && null != this.topoGraphSelected){
            this.id = 'moduleRelationshipDiv';
        }
        console.log(this.type)
    }

    ngOnChanges(changes: SimpleChanges) {
        this.addParamsObj();
        console.log("onchange")
        $('.symmetryautoLayout').click();
    }

    ngAfterViewInit() {
        this.addParamsObj()
        console.log("afterViewInit");
    }

    // clearParasObj() {
    //     if(document.getElementById(this.id) != null) {
    //         let element = document.getElementById(this.id);
    //         let childNodes = element.childNodes;
    //         let subChild = childNodes[0].childNodes;
    //         console.log('sub',subChild);
    //         if (childNodes != null && childNodes.length > 0) {
    //             console.log(element.childNodes[0].childNodes[0]);
    //             console.log(element.childNodes[0].childNodes[0].childNodes.length);   
    //             element.childNodes[0].childNodes[0].removeChild(element.childNodes[0].childNodes[0].childNodes[0]);
                
    //         }
    //         console.log("child",childNodes);
    //         console.log( "child1",childNodes[0].childNodes);
    //         console.log("clear");
    //     }
    //     this.isNew = false;
    // }

    addParamsObj() {
        if (document.getElementById(this.id) != null) {
            
            let element = document.getElementById(this.id)
            let childNodes = element.childNodes
            if (childNodes != null && childNodes.length > 0) {
                element.removeChild(element.childNodes[0])
            }
            var params = {
                // consumeGraphID: this.topoGraphSelected.consumeGraphID,
                groupID: this.topoGraphSelected.groupID,
                divId: this.id,  //承载页面的Div id
                topoName: this.topoGraphSelected.consumeGraphName, // 承载页面的name
                labstr: this.labelStr, // 标签内容
                viewType:this.type,//显示页面的类型，small，view，edit,new,viewInstance
                topoGraphSelected: this.topoGraphSelected.topologyJson,//拓扑图信息
                moduleOrInstance:this.moduleOrInstance,
                
            };
            console.log("params")
            this.topologyEditor.init(params);
            // this.isNew = true;
        }
    }

    timer: any;
    bdlchangeSelectedModule() {
        clearTimeout(this.timer);
        if(this.moduleOrInstance == "viewInstance") {
            this.getSelectNodeType();
            // console.log("2");
        }
        
    }


    changeSelectedModule(){
        
        clearTimeout(this.timer);
        this.timer=setTimeout(function(){

        },250)
        if(this.moduleOrInstance == "module") {
            this.getSelectNodeType()
        }  
        // console.log(this.selectedModuleID)
    }

    getSelectNodeType() {
        if(null != this.topologyEditor.network.getElementBox().getSelectionModel().getLastData()){
            var lastNode = this.topologyEditor.network.getElementBox().getSelectionModel().getLastData();
            if(JSON.stringify(lastNode._styleMap).indexOf("group") < 0) {
                this.selectedModuleID = this.topologyEditor.network.getElementBox().getSelectionModel().getLastData()._id;
                this.event.emit(this.selectedModuleID.indexOf('_self')>=0?this.selectedModuleID.substring(0,this.selectedModuleID.indexOf('_self')):this.selectedModuleID);
            }
        }  
    }

}