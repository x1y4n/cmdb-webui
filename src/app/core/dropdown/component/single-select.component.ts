import { Component, OnChanges, OnDestroy, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core'


@Component({
    selector: 'single-select',
    templateUrl: '../view/single-select.component.html',
    styles: [`
        .list{
            height:140px;
            overflow-y:auto;margin-bottom:
        }
        .list>li{
            cursor: pointer;
            margin: 5px 0;
            height: 26px;
            line-height: 26px;
            text-indent: 4px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
        .list>li:hover{
            background: #7a9ed8;
            color: white;
            border: 1px solid #6587b5;
        }     
        .contain{
            width:150px;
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
            left: 9px;
            width:150px
        }
        .listbottom>input{
            height:34px;
            width:142px
        }
        .contain>span{
            position: absolute;
            right: 10px;
            top: 45%;
        }
        .mr{
            position:relative;
            left:0;
        }
        .tit{
          height: 32px;
          padding-top: 6px;
          color: #666;
          width: 160px !important;
          position: inherit;
        }
        .contain .empty-drop-x{
            position: absolute !important;
            top: 0px;
            right: 20px;
            padding: 4px 2px;
        }
        .drap-icon {
          position: absolute !important;
          right: -16px;
          top: -16px;
          width: 160px;
        }
        .drap-icon i {
          padding: 4px 2px;
          position: absolute;
          top: -8px;
          right: -4px;
        }
        .ant-dropdown {
          
        }
    `]
})

export class SingleSelectComponent implements OnChanges, OnInit {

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
    //样式调整
    @Input()
    textPosition: string = '10px'

    dataShown: any

    @Input()
    doFlag: Number

    @Input()
    width: string = ''
    title: string = ''

    //是否显示x
    showX: boolean = false

    ngOnChanges(changes: SimpleChanges) {
        if (this.selectedDate == '') {
            this.title = this.tit
        }
        let dataChange: SimpleChange = changes['data'];
        let flagChange: SimpleChange = changes['doFlag'];
        let selChange: SimpleChange = changes['selectedDate'];
        this.dataShown = this.data?this.data.slice(0,20):[]
        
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
        this.fade();
    }

    //获取焦点展示列表
    show() {
      if (this.listShow) {
        this.fade();
      } else {
        this.listShow = true;
        console.log(this.listShow)
      }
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
                }).slice(0,20)
            } else {
                this.dataShown = this.data?this.data.slice(0,20):[]
            }
        } else {
            if (str != undefined) {
                this.dataShown = this.data.filter((val: any) => {
                    return val.toUpperCase().indexOf(str.toUpperCase()) != -1;
                }).slice(0,20)
            } else {
                this.dataShown = this.data?this.data.slice(0,20):[]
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