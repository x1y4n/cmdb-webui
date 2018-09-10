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

  `],
})

export class relationTree implements OnInit, OnChanges {

    @Input()
    relationTreeModule: Array<any> = []

    @Output()
    moduleNodeInfo: EventEmitter<any> = new EventEmitter<any>()

    @Input()
    wordColor: string = "#000"

    constructor(private CmdbService: CmdbService) {

    }

    ngOnInit() {

    }

    ngOnChanges() {
        console.log(this.relationTreeModule)
    }

    showRelationInstance(e: any, item: any) {
        // console.log(item)
        console.log(e.target)
        this.CmdbService.moduleNodeInfo.emit(item)
    }
}
