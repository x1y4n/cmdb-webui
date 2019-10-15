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

    title: string = "全部";
    keyword:string = '';
    groupListOnSearch: Array<any>;

    search(){
        let result = this.groupList.filter(item => {
            return item.groupName.indexOf(this.keyword) > -1
        })
        this.groupListOnSearch= result
    }
    openList() {
        this.displayList = !this.displayList;
    }

    getChooseList(item:any) {
        this.chooseTitle = item.maintainGroupID == -999?  "全部" : item.groupName ;
        if(item == -999) {
            this.chooseTitle = "全部";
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
        this.chooseTitle = "按维护组筛选";
        this.groupListOnSearch = this.groupList
    }
}