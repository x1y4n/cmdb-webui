import { Component, OnChanges, OnDestroy, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core'

@Component({
    selector: "group-select",
    templateUrl: "../view/group-select.component.html",
    styles: [
        `
        
        a:hover,a:focus{
            text-decoration:none;
        }
        li:hover{
            background-color: rgba(0,0,0,0.2)
        }

        li{
            padding: 5px 0;
        }
        
        `
    ]
})


export class groupSelectComponent implements OnChanges, OnInit {

    @Input() groupList: Array<any>;
    @Input() sel: number;
    @Input() chooseTitle: string;
    @Input() sign: boolean;
    @Output() selectedMaintainGroup = new EventEmitter();

    displayList: boolean = false;

    title: string = this.sign ? "仓库" : "全部";

    openList() {
        this.displayList = !this.displayList;
    }

    getChooseList(item:any) {
        this.chooseTitle = item.maintainGroupID == -999?  (this.sign ? "仓库" : "全部") : item.groupName ;
        if(item == -999) {
            this.chooseTitle = this.sign ? '全部' : '仓库';
        }
        this.displayList = false;
        this.selectedMaintainGroup.emit(item);
    }

    

    windowMask() {
        this.displayList = false;
    }

    ngOnChanges() {
    }

    ngOnInit() {
        this.chooseTitle = "按照维护组进行筛选";
    }
}