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

    width: number;

    
        
    


    ngOnInit() {
        if('instance' == this.moduleOrInstance && this.topoGraphSelected.consumeGraphID){
            this.id = this.topoGraphSelected.consumeGraphID;
        }
        if(('module' == this.moduleOrInstance || 'viewInstance' == this.moduleOrInstance) && null != this.topoGraphSelected){
            this.id = 'moduleRelationshipDiv';
        }
    }

    ngOnChanges(changes: SimpleChanges) {
        this.addParamsObj();
    }

    ngAfterViewInit() {
        this.addParamsObj()
        if($(".topo-pic-box")) {
            this.width = $(".topo-pic-box").height();
            this.getWidth.emit(this.width);
        }
            
    }

    addParamsObj() {
        if (document.getElementById(this.id) != null) {
            let element = document.getElementById(this.id)
            let childNodes = element.childNodes
            if (childNodes != null && childNodes.length > 0) {
                element.removeChild(element.childNodes[0])
            }
            var params = {
                consumeGraphID: this.topoGraphSelected.consumeGraphID,
                groupID: this.topoGraphSelected.groupID,
                divId: this.id,  //承载页面的Div id
                
                viewType:this.type,//显示页面的类型，small，view，edit,new,viewInstance
                topoGraphSelected: this.topoGraphSelected.topologyJson,//拓扑图信息
                moduleOrInstance:this.moduleOrInstance,
                
            };
            console.log("params")
            this.topologyEditor.init(params);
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
            this.selectedModuleID = this.topologyEditor.network.getElementBox().getSelectionModel().getLastData()._id;
            this.event.emit(this.selectedModuleID.indexOf('_self')>=0?this.selectedModuleID.substring(0,this.selectedModuleID.indexOf('_self')):this.selectedModuleID);
            
        }  
        // console.log(this.moduleOrInstance)
        // console.log(this.topologyEditor.network.getElementBox().getSelectionModel().getLastData()) 
    }

}