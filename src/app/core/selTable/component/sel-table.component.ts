import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
@Component({
    selector: 'sel-table',
    templateUrl: '../view/sel-table.component.html',
    styleUrls: ['../view/style.css']
})
export class SelTableComponent implements OnInit, OnChanges {


    @Output()
    selOption: EventEmitter<any> = new EventEmitter<any>()
    @Output()
    selIns: EventEmitter<any> = new EventEmitter<any>()



    //全部下拉数据
    @Input()
    all: Array<any> = []
    //表格展示的数据 
    selTableInfo: Array<any> = []
    //初始化带过来的已经选中
    @Input()
    seled: Array<any> = []

    //选中role
    selRole: string = '000'

    @Input()
    selTitle: string = ''
    @Input()
    title: string = ''
    @Input()
    name: string = ''


    //表头th
    allTh: Array<any> = []
    //当前moduleID
    moduleID: string = ''
    //实例info
    insInfo: Array<any> = []


    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        this.selRole = '000'
        console.log(this.all)


    }



    //选中option
    addOption() {
        // console.log(this.selRole)
        for (let tab of this.seled) {
            if (tab.data.ID == this.selRole) {
                this.selRole = '000'
                return false
            }
        }

        for (let role of this.all) {
            if (role.data.ID == this.selRole) {
                this.seled.push(role)
                // console.log(this.seled)
                this.selOption.emit(this.seled)
                // console.log(this.seled)
                this.selTableInfo = this.selectTabs()
                //发请求得到实例信息
                let url = 'instance/queryInstance.do?moduleID=' + role.moduleID + '&pageSize=9999&pageNum=1'
                this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                    if (data.code = '000000') {
                        let ins: any = []
                        ins['insname'] = role['name']
                        ins['insinfo'] = data.data.resultSet
                        this.insInfo.push(ins)
                    }
                })
                // console.log(this.insInfo)
                this.selRole = '000'
                return false
            }
        }
        this.selRole = '000'

    }

    delSelTab(params: any) {
        for (let i = 0; i < this.seled.length; i++) {
            if (this.seled[i]['name'] == params['name']) {
                this.seled.splice(i, 1)
                this.selOption.emit(this.seled)
                this.selRole = '000'
                break
            }
        }
        for (let j = 0; j < this.selTableInfo.length; j++) {
            if (this.selTableInfo[j]['name'] == params['name']) {
                this.selTableInfo.splice(j, 1)
                break
            }
        }
    }

    ngOnChanges() {

        console.log(this.all)
        //带过来的数据默认显示
        if (this.seled != undefined && this.seled != []) {
            for (let sel of this.seled) {
                for (let allInfo of this.all) {
                    if (sel.name == allInfo.name) {
                        this.selTableInfo.push(allInfo)
                    }

                }
            }
        }

        if (this.all != undefined && this.all.length > 0 && this.seled != []) {

            let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.all[0].moduleID
            // this.moduleID = data.moduleID
            //发请求返回实例属性名 allTh为当前关联模型的表头
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data.code == '000000') {
                    for (let ins of data.data) {
                        this.allTh.push(ins.attributesName)
                    }
                    return
                }
            })

        }
        //ins id变化查实例数据展示在表格

    }

    //过滤已经筛选的tabs
    selectTabs() {
        let arr = []
        for (let sel of this.seled) {
            for (let allInfo of this.all) {
                if (sel.name == allInfo.name) {
                    arr.push(allInfo)
                }

            }
        }

        return arr
    }

    //显示实例数据
    showDetail(row: any) {
        this.selIns.emit(row)
    }
}