import { Component, OnInit, OnChanges, Output, Input, EventEmitter, ViewChild, Renderer2, ElementRef } from '@angular/core'
import { CmdbService } from '../../../core/service/cmdb-service.service'
import { Observable } from 'rxjs/Observable';

@Component({
    selector: "relation-tree",
    templateUrl: "../view/relation-tree.component.html",
    styleUrls: ['./style.css', `
    ul{
      padding-left: 24px;
      border-left:1px dashed #ccc;
    }
    li{
      height: 28px;
      line-height: 28px;
    }

    .demo--label{
        display:inline-block
    }
    .demo--radio{
        display:none
    }
    .demo--radioInput{
        background-color:#fff;
        border:2px solid rgba(0,0,0,0.15);
        border-radius:100%!important;
        display:inline-block;
        height:18px;
        margin-right:4px;
        margin-top:-1px;
        vertical-align:middle;
        width:18px;
        line-height:1
    }
    .demo--radio:checked + .demo--radioInput::before{
        background-color:#00A1E9;
        border-radius:100%!important;
        content:"";
        display:inline-block;
        height:10px;
        margin-left:5px;
        margin-top:5px;
        width:10px
    }
    .demo--checkbox.demo--radioInput,
    .demo--radio:checked + .demo--checkbox.demo--radioInput::before{
        border-radius:0
    }
    .demo--radio:checked + .demo--radioInput{
        border:2px solid #00A1E9;
    }

    .selected-module{
      background-color: #e2efff;
      color: #498fe0!important;
    }
    a:hover{
      background-color: #e2efff;
      color: #498fe0!important;
    }

    .back-up{
      height: 24px;
    }

    .go-up:hover{
        background: #bfbfbf;
        font-size: 20px;
        border-radius: 7px!important;
    }
  `],
})

export class relationTree implements OnInit, OnChanges {

    @Input()
    relationTreeModule: Array<any> = []

    @Output()
    moduleNodeInfo: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    nextModuleInfo: EventEmitter<any> = new EventEmitter<any>()

    @Input()
    wordColor: string = "#000"

    @Input()
    relationTreeModuleUp: Array<any>

    @Input()
    ralationshipLevel: string

    @Input()
    ModuleID: number;

    @Input()
    recordHistory: Array<any> = [] 

    @Input()
    selectedModuleName: string

    selected: number = -99; 

    showNextTag: number = -1

    selectTwo: number = -1

    @Input()
    history: Array<any> 

    flag: any = {
        isSelect: false,
        i: 1,
        next: {}
    }

    constructor(private CmdbService: CmdbService) {

    }

    ngOnInit() {
      //如果有选中的，则首次触发事件通知父组件，刷新表格，根据selected选中的条件，可能日后需要修改
        if(this.selected!==-99){
            this.moduleNodeInfo.emit(this.relationTreeModule[this.selected])
        }else if(this.selectTwo!==-1){
            this.moduleNodeInfo.emit(this.relationTreeModule[this.selectTwo])
        }
       
    }

    ngOnChanges() {
        this.relationTreeModule.forEach((val: any, i: any) => {
            if(this.selectedModuleName == val.ralationshipModule) {
                this.selected = i
            }
        })
    }

    showRelationInstance(e: any, item: any, i: number, up?: string) { 
        
        if(this.flagS == 1) {
            this.selectTwo = i
        } else {
            this.selected = i // add+
            this.selectTwo = -1
        }
        this.moduleNodeInfo.emit(item)
    }

    getNextModule(item: any, index: number) {
        console.log(item.relaModuleName)
        this.flag.i = index
        this.flag.isSelect = !this.flag.isSelect
    }

    nextModule(e: any, item: any, up?: any) {
        e.stopPropagation() 
        this.selected = -9 
        this.recordHistory.push(this.relationTreeModule) // add+
        this.nextModuleInfo.emit(item)
    }

    goPreRelationship() {
        let getHistory = this.recordHistory.pop()
        // this.relationTreeModule = getHistory
        this.nextModuleInfo.emit(getHistory)
        console.log(getHistory)
    }  
    
    show(index: number) {
        this.showNextTag = index;
    }

    hide(index: number) {
        this.showNextTag = -1;
    }

    flagS: number = 0
    
    @Output()
    selectedMul: EventEmitter<any> = new EventEmitter<any>()
    selectedM(n: number) {
        this.flagS = n == 1? 0 : 1
        this.selectedMul.emit(n)
    }
}
