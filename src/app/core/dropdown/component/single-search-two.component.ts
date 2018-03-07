import { Component, OnChanges, OnDestroy, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core'

@Component({
        selector: 'single-search-two',
        templateUrl: '../view/single-search-two.component.html',
        styles: [`
        .list{
            height:140px;
            overflow-y:auto;margin-bottom:
        }
        .list>li{
            cursor:pointer;
            margin:5px 0;
            height:26px;
            line-height:26px;
            text-indent:10px
        }
        .list>li:hover{
            background: #7a9ed8;
            color: white;
            border: 1px solid #6587b5;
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
            position:absolute;
            z-index: 20000;
            background: #fff;
            width:100%
        }
        .listbottom>input{
            height:32px;
            width:100%
        }
        .contain>span{
            position: absolute;
            right: 10px;
            top: 45%;
        }
        .mr{
            position:relative;
            left:118px
        }
        .tit{
            height: 32px;
            padding-top: 6px;
            color: #666;
            width: 220px;
            text-indent: -100px;
            position: inherit;
        }
        .empty-x{
            margin-right: 18px;
            margin-top: -9px;
        }
        `]
})

export class SingleSearchTwoComponent implements OnChanges, OnInit {
    @Input()
    data: Array<any> = [] //所有数据

    @Output()
    dataSubmit = new EventEmitter()

    listShow: boolean = false

    @Input()
    selectedDate: any = ''//存放选中数据

    @Input()
    param1: string = ''
    @Input()
    param2: string = ''
    @Input()
    tit: string = ''

    @Input() attrName: any;
    // @Input() allOptionData: any;
    @Input() insRefData: string;

    @Input() attributesType: string;

    dataShown: any

    @Input()
    doFlag: Number

    @Input()
    width: string = ''
    title: any = ''

    //是否显示x
    showX: boolean = false

    ngOnChanges(changes: SimpleChanges) {
        let dataChange: SimpleChange = changes['data'];
        let flagChange: SimpleChange = changes['doFlag'];
        let selChange: SimpleChange = changes['selectedDate'];
        // this.data = this.allOptionData
        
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
                        if(row.Name == this.selectedDate) {
                            this.title = row.Name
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
        // console.log(this.selectedDate)
    }
    //选中列表中的数据
    select(data: any) {
        this.listShow = false
        if (this.param1 == '' && this.param2 == '') {
            //不带参数的arr
            
            // this.selectedDate = data
            if(this.attributesType == "OPTION") {
                this.selectedDate = data
            }
            if(this.attributesType == "REFERENCE"){
                this.selectedDate = data.Name
                // console.log(data)
            }
            this.title = this.selectedDate
            this.dataSubmit.emit(this.selectedDate)
        } else {
            // 带参数的obj
            this.title = data[this.param1]
            // this.selectedDate = data[this.param2]
            if(this.attributesType == "OPTION") {
                this.selectedDate = data[this.param2]
            }
            if(this.attributesType == "REFERENCE"){
                this.selectedDate = data[this.param2].Name
            }
            this.dataSubmit.emit(this.selectedDate)
        }
        // console.log(this.selectedDate)
        console.log(this.data, this.selectedDate)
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
        this.showX = false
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
                    if(this.attributesType == "OPTION") {
                        return val.toUpperCase().indexOf(str.toUpperCase()) != -1;
                    }
                    if(this.attributesType == "REFERENCE") {
                        return val.Name.toUpperCase().indexOf(str.toUpperCase()) != -1;
                    }
                })
            } else {
                this.dataShown = this.data
            }
        }
    }

    empty() {
        if (this.param1 == '' && this.param2 == '') {
            //不带参数的arr
            this.title = this.tit
            this.selectedDate = ''
            this.dataSubmit.emit(this.selectedDate)
        } else {
            // 带参数的obj
            this.title = this.tit
            this.selectedDate = ''
            this.dataSubmit.emit(this.selectedDate)
        }
    }


}