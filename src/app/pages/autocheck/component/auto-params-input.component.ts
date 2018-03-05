import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
@Component({
    selector: 'auto-params-input',
    templateUrl: './../view/auto-params-input.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoParamsInputComponent implements OnInit {


    constructor(private route: ActivatedRoute) {

    }

    ngOnInit() {



    }
    //添加输入输出参数 1 输入 2 输出
    addParam(flag: number) {

    }
    //删除一行参数 1 输入 2 输出
    delParam(flag: number) {

    }


}
