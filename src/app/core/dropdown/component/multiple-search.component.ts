import { Component, OnChanges, OnDestroy, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core'


@Component({
    selector: 'multiple-search',
    templateUrl: '../view/multiple-search.component.html',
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
        .selected{
            margin:20px 0 0 0
        }      
        .selected>li{
           background: hsl(219, 100%, 64%);
    color: white;
    margin: 3px;
    padding: 4px;
    cursor: pointer;
    float: left;
    display: block;
    font-size: 12px;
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
        }
        .tit{
            height: 32px;
    text-align: center;
    padding-top: 6px;
    color: #666;
        }
    `]
})

export class MultipleSearchComponent implements OnChanges, OnInit {

    @Input()
    data: any = []

    @Output()
    dataSubmit = new EventEmitter()

    listShow: boolean = false

    @Input()
    selectedDate: Array<any> = []//存放选中数据

    @Input()
    param1: string = ''
    @Input()
    title: string = ''
    dataShown: any

    ngOnChanges(changes: SimpleChanges) {
        let dataChange: SimpleChange = changes['data'];
        if (dataChange && changes['data'].currentValue != changes['data'].previousValue) {
            this.dataShown = this.data;
        }
    }
    ngOnInit() {

    }
    //选中列表中的数据
    select(data: any) {
        this.listShow = false
        if (this.selectedDate.length == 0) {
            this.selectedDate.push(data)
        } else {
            for (let i = 0; i < this.selectedDate.length; i++) {
                if (this.selectedDate[i][this.param1] == data[this.param1]) {
                    this.selectedDate.splice(i, 1)
                    break
                } else if (i == this.selectedDate.length - 1 && this.selectedDate[i][this.param1] != data[this.param1]) {
                    this.selectedDate.push(data)
                    break
                }
            }
        }
        this.dataSubmit.emit(this.selectedDate)
    }
    //移除选中项
    remove(i: any) {
        this.selectedDate.splice(i, 1)
        this.dataSubmit.emit(this.selectedDate)
    }
    //获取焦点展示列表
    show() {
      if (this.listShow) {
        this.fade();
      } else {
        this.listShow = true;
        this.dataShown = this.data;
      }
    }
    //鼠标离开隐藏列表
    fade() {
        this.listShow = false
        this.search()
    }
    search(str?: any) {
        if (str != undefined) {
            this.dataShown = this.data.filter((val: any) => {
                return val[this.param1].toUpperCase().indexOf(str.toUpperCase()) != -1;
            })
        } else {
            this.dataShown = this.data
        }
    }
}