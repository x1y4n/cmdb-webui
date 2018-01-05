import { Component, OnChanges, OnDestroy, OnInit, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core'


@Component({
    selector: 'multiple-search',
    templateUrl: '../view/multiple-search.component.html',
    styles: [`
        .list{
            height:200px;
            overflow-y:auto;
        }
        .list>li{
            cursor:pointer;
            margin:2px 0
        }
        .list>li:hover{
            background:#337ab7;
            color:white;
        }     
        .selected{
            margin:0
        }      
        .selected>li{
            background:#337ab7;
            color:white;
            margin:5px;
            padding:5px;
            cursor:pointer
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
        }
        .listbottom>input{
            height:34px;
        }
        .contain>span{
            position: absolute;
            right: 10px;
            top: 45%;
        }
        .mr{
            position:relative;
        }
    `]
})

export class MultipleSearchComponent implements OnChanges, OnInit {

    @Input()
    data: any = []

    @Output()
    dataSubmit = new EventEmitter()

    listShow: boolean = false

    selectedDate: Array<any> = []//存放选中数据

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
        if (this.selectedDate.length == 0) {
            this.selectedDate.push(data)
        } else {
            for (let i = 0; i < this.selectedDate.length; i++) {
                if (this.selectedDate[i] == data) {
                    this.selectedDate.splice(i, 1)
                    break
                } else if (i == this.selectedDate.length - 1 && this.selectedDate[i] != data) {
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
        this.listShow = true
    }
    //鼠标离开隐藏列表
    fade() {
        this.listShow = false
    }
    search(str: any) {
        this.dataShown = this.data.filter((val: any) => {
            return val.toUpperCase().indexOf(str.toUpperCase()) != -1;
        })
    }
}