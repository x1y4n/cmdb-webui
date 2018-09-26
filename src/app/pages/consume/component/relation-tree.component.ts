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
        transform:scale(0.8);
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

    recordHistory: Array<any> = []

    recordHistoryUp: Array<any> = []
    selected: number = -99;

    selectedUp: number = -9
    flag: any = {
        isSelect: false,
        i: 1,
        next: {}
    }

    constructor(private CmdbService: CmdbService) {

    }

    ngOnInit() {

    }

    ngOnChanges() {
        // this.recordHistory.push(this.relationTreeModule)
        console.log(this.relationTreeModule)
        console.log("relationTreeModuleUp", this.relationTreeModuleUp)
    }

    showRelationInstance(e: any, item: any, i: number, up?: string) {
        // console.log(item)
        if (up == 'up') {
            this.selectedUp = i
            this.selected = -99
            item['up'] = 'up'
        } else {
            this.selected = i
            this.selectedUp = -9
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
        if (up == 1) {
            item.direction = 1
            this.recordHistoryUp.push(this.relationTreeModuleUp)//上层关系
        } else{
            this.recordHistory.push(this.relationTreeModule)
        }
        this.nextModuleInfo.emit(item)
    }

    goPreRelationship() {
        let getHistory = this.recordHistory.pop()
        // this.relationTreeModule = getHistory
        this.nextModuleInfo.emit(getHistory)
        console.log(getHistory)
    }

    goPreRelationshipUp(up: number) {
        let getHistory = this.recordHistoryUp.pop()
        // this.relationTreeModule = getHistory
        getHistory.direction = 1
        this.nextModuleInfo.emit(getHistory)
        console.log(getHistory)
    }
}
