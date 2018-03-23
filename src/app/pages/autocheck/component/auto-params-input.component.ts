import { OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges, Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
    selector: 'auto-params-input',
    templateUrl: './../view/auto-params-input.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoParamsInputComponent implements OnInit {

    //传入参数
    @Input()
    datas: Array<any> = []

    @Output()
    dataChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private route: ActivatedRoute) {

    }

    ngOnInit() {

    }
    //改变文字后 传给父
    emitChange() {
        this.dataChange.emit(this.datas)
    }


    //添加输入输出参数 1 输入 2 输出
    addParam(ind: number) {
        if (ind == 0) {
            this.datas = [{
                arg: '',
                type: 'text',
                defaultValue: '',
                required: false,
                description: ''
            }]
            return
        }
        this.datas.splice(ind, 0, {
            arg: '',
            type: 'text',
            defaultValue: '',
            required: false,
            description: ''
        })
        this.dataChange.emit(this.datas)
    }
    //删除一行参数 1 输入 2 输出
    delParam(ind: number) {
        this.datas.splice(ind - 1, 1)
        this.dataChange.emit(this.datas)
    }


}
