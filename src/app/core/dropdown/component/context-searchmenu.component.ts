import { Component, OnChanges, OnDestroy, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core'


@Component({
    selector: 'context-searchmenu',
    templateUrl: '../view/context-searchmenu.component.html',
    styles: [`
        .list{
            height:140px;
            overflow-y:auto;margin-bottom:0px
        }
        .position-rel{
            position:relative
        }
        .list>li{
            cursor:pointer;
            margin:2px 0;
            height:26px;
            line-height:26px;
            text-indent:10px
        }
        .list>li:hover{
            background:#4888ff;
            color:white;
        }     
        .contain{
            width:100%;
            min-height:34px;
            border:1px solid #c2cad8;
            position:relative;
            padding-right: 25px;
            background:#fff
        }
        .contain:hover{
            cursor:pointer
        }
        .listbottom{
            border:1px solid #c2cad8;
            padding:4px;
            background: #fff;
            width:100%;
            display:inline-block
        }
        .listbottom>input{
            height:34px;
            width:100%
        }
        .contain>span{
            position: absolute;
            right: 10px;
            top: 45%;
        }
        .empty-x{
            margin-right: 18px;
    margin-top: -9px;
        }
    `]
})

export class ContextSearchMenuComponent implements OnChanges, OnInit {

    @Input()
    data: Array<any> = [] //所有数据

    @Output()
    dataSubmit = new EventEmitter()

    //过滤关键字
    keyword: string = ''

    @Input()
    selectedDate: string = ''//存放选中数据

    @Input()
    param1: string = ''
    @Input()
    param2: string = ''

    dataShown: any

    @Input()
    doFlag: Number

    @Input()
    width: string = ''
    @Input()
    height: number = null


    //是否显示x
    showX: boolean = false

    ngOnChanges(changes: SimpleChanges) {
        let dataChange: SimpleChange = changes['data'];
        let flagChange: SimpleChange = changes['doFlag'];
        let selChange: SimpleChange = changes['selectedDate'];
        this.dataShown = this.data
        if (!dataChange || dataChange.currentValue == undefined || dataChange.currentValue == dataChange.previousValue) {
            if (!flagChange) {
                //保存或者刚进来
                return
            }
            if (this.data == undefined) {
                return
            }
        }
        //编辑 dataChange
        if (!flagChange || flagChange.currentValue != flagChange.previousValue) {
            if (this.selectedDate == '' || this.selectedDate == undefined) {
                this.keyword = ''
            } else {
                if (this.param1 == '' && this.param2 == '') {
                    for (let row of this.data) {
                        if (row == this.selectedDate) {
                            this.keyword = row
                        }
                    }
                } else {
                    for (let row of this.data) {
                        if (row[this.param2] == this.selectedDate) {
                            this.keyword = row[this.param1]
                        }
                    }
                }
            }
        } else if (!selChange || selChange.currentValue != selChange.previousValue) {
            //选择选项
            this.keyword = this.selectedDate
        }
    }

    ngOnInit() {

    }
    //选中列表中的数据
    select(data: any) {
        if (this.param1 == '' && this.param2 == '') {
            //不带参数的arr
            this.keyword = data
            this.selectedDate = data
            this.dataSubmit.emit(this.selectedDate)
        } else {
            // 带参数的obj
            this.keyword = data[this.param1]
            this.selectedDate = data[this.param2]
            this.dataSubmit.emit(this.selectedDate)
        }
    }
    search() {
        if (this.param1 != '' && this.param2 != '') {
            if (this.keyword != undefined) {
                this.dataShown = this.data.filter((val: any) => {
                    return val[this.param1].toUpperCase().indexOf(this.keyword.toUpperCase()) != -1;
                })
            } else {
                this.dataShown = this.data
            }
        } else {
            if (this.keyword != undefined) {
                this.dataShown = this.data.filter((val: any) => {
                    return val.toUpperCase().indexOf(this.keyword.toUpperCase()) != -1;
                })
            } else {
                this.dataShown = this.data
            }
        }
    }

    empty() {
        if (this.param1 == '' && this.param2 == '') {
            //不带参数的arr
            this.keyword = ''
            this.selectedDate = ''
            this.dataSubmit.emit(this.selectedDate)
        } else {
            // 带参数的obj
            this.keyword = ''
            this.selectedDate = ''
            this.dataSubmit.emit(this.selectedDate)
        }
    }
}