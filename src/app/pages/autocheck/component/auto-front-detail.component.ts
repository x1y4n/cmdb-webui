import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'auto-front-detail',
    templateUrl: './../view/auto-front-detail.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoFrontDetailComponent implements OnInit {

    // 所选脚本id
    id: any;
    // 执行到那一步的ind
    stepInd: number = 0;


    // 查询 搜索机器列表
    keyword: string = '';
    // 查询 搜索脚本列表    
    shellKey: string = '';

    // 第一步
    // 是否显示已选择机器div
    showMachine: boolean = false;

    // 第二步

    // 第三步

    // 给表传选择机器表头
    th: [
        {
            name: '机器名称',
            param: 'hostName'
        }, {
            name: 'IP',
            param: 'iP'
        }, {
            name: '所属系统',
            param: 'appSystem'
        }, {
            name: 'CI编号',
            param: 'cICode'
        }
    ];
    // 给表传选择脚本 表头
    shellth: Array<any> = [];

    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {

    }

    ngOnInit() {
        this.id = this.route.params['value']['id']


    }

    // 下一步 用数字统计执行到哪一步
    nextStep() {
        if (this.stepInd == 1) {
            console.log('保存并提交啦')
        }
        this.stepInd += 1
    }

    // 上一步
    preStep() {
        this.stepInd -= 1
    }



    // 第一步执行规则开始
    // 脚本预览
    preview() {

    }
    // 获取 搜索脚本列表
    searchShell() {
        console.log(this.shellKey)
    }
    // 第一步执行规则结束

    // 第二步选择机器开始
    // 第二步查询 搜索机器列表
    searchMachine() {
        console.log(this.keyword)
    }
    // 查看已选机器
    viewMachine() {
        this.showMachine = true;
    }
    // 第二步结束
}
