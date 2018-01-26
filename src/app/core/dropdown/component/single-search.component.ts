import { Component, OnChanges, OnDestroy, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core'


@Component({
    selector: 'single-search',
    templateUrl: '../view/single-search.component.html',
    styles: [`
        .list{
            height:150px;
            overflow-y:auto;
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
            width:220px;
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
            position:absolute;
            z-index: 20000;
            background: #fff;
            width:100%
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
        .mr{
            position:relative;
            left:110px
        }
        .tit{
        height: 32px;
    padding-top: 6px;
    color: #666;
    width: 280px;
    text-align: left;
    position: inherit;
    left: -100px;
        }
    `]
})

export class SingleSearchComponent implements OnChanges, OnInit {

    @Input()
    data: Array<any> = [] //所有数据

    @Output()
    dataSubmit = new EventEmitter()

    listShow: boolean = false

    @Input()
    selectedDate: string = ''//存放选中数据

    @Input()
    param1: string = ''
    @Input()
    param2: string = ''
    @Input()
    tit: string = ''

    dataShown: any

    @Input()
    doFlag: Number

    title: string = ''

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
                this.title = this.tit
            } else {
                if (this.param1 == '' && this.param2 == '') {
                    for (let row of this.data) {
                        if (row == this.selectedDate) {
                            this.title = row
                        }
                    }
                } else {
                    for (let row of this.data) {
                        if (row[this.param2] == this.selectedDate) {
                            this.title = row[this.param1]
                        }
                    }
                }
            }
        } else if (!selChange || selChange.currentValue != selChange.previousValue) {
            //选择选项
            this.title = this.selectedDate
        }
    }

    ngOnInit() {

    }
    //选中列表中的数据
    select(data: any) {
        this.listShow = false
        if (this.param1 == '' && this.param2 == '') {
            //不带参数的arr
            this.title = data
            this.selectedDate = data
            this.dataSubmit.emit(this.selectedDate)
        } else {
            // 带参数的obj
            this.title = data[this.param1]
            this.selectedDate = data[this.param2]
            this.dataSubmit.emit(this.selectedDate)
        }
    }

    //获取焦点展示列表
    show() {
        setTimeout(() => {
            this.listShow = true
        }, 200)
    }
    //鼠标离开隐藏列表
    fade() {
        this.listShow = false
        this.search()
    }
    search(str?: any) {
        if (this.param1 != '' && this.param2 != '') {
            if (str != undefined) {
                this.dataShown = this.data.filter((val: any) => {
                    return val[this.param1].toUpperCase().indexOf(str.toUpperCase()) != -1;
                })
            } else {
                this.dataShown = this.data
            }
        } else {
            if (str != undefined) {
                this.dataShown = this.data.filter((val: any) => {
                    return val.toUpperCase().indexOf(str.toUpperCase()) != -1;
                })
            } else {
                this.dataShown = this.data
            }
        }
    }
}