import { Component, OnInit, Input, EventEmitter, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Jsonp } from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
// import { data } from '../data';
declare var $: any;
@Component({

    selector: 'cmdb-module',
    templateUrl: '../view/cmdb-module.component.html'
})
export class CmdbModuleComponent implements OnInit, OnChanges {

    //切换tab页面
    show: number = 1;

    //模型数据
    data: Array<any>;

    //接父组件传来的tabid
    @Input()
    tabInfo: any;

    //属性列表为空时将编辑显示新建
    onlyNew: number = 1


    //关系列表展现方式 1为表格 2为图形
    relaTabFlag: number = 1

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private jsonp: Jsonp) { }


    ngOnInit() {
        this.showData()

    }

    //nav改变传递moduleID显示相应模型数据
    ngOnChanges(changes: SimpleChanges) {
        console.log('111111' + this.tabInfo)
        this.showData()
    }

    //显示模型属性数据
    showData() {
        let url = 'http://192.168.1.158:9999/webserver/moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfo
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.data = data['data'];
                if (this.data.length == 0) {
                    this.onlyNew = 2
                    console.log(this.onlyNew + 'lalalal')
                } else {
                    this.onlyNew = 1
                    console.log(this.onlyNew + 'lalalal')

                }
            } else {
                console.log('接口不通啦')
            }

        });
        // this.data = data['data'];
    }

    //切换tab
    showOrNot(state: number) {
        this.show = state
    }

    //退出编辑属性定义
    cancelEdit() {
        this.show = 1
        this.showData()
    }

    //新建属性定义
    addNewAttr() {
        let obj = {
            "attributesName": '',
            "attributesType": '',
            "createTime": '',
            "createUser": "admin",
            "isCode": false,
            "isRequired": false,
            "islabel": false,
            "issable": true,
            "length": 0,
            "level": this.data.length + 1,
            "moduleID": this.data['moduleId']
        }
        this.data.push(obj)
    }

    //保存属性
    saveModelAttr() {
        console.log(this.data)
        let checkFlag = false
        for (let i in this.data) {
            if (this.data[i]['attributesName'] == '' || this.data[i]['attributesName'] == undefined) {
                alert('属性名不可为空')
                return checkFlag = false
            } else if (this.data[i]['attributesType'] == '' || this.data[i]['attributesType'] == undefined) {
                alert('属性类型不可为空')
                return checkFlag = false
            } else {
                checkFlag = true
            }
        }
        if (checkFlag = true) {
            let url = 'http://192.168.1.158:9999/webserver/moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfo
            let params = '&attributes=' + JSON.stringify(this.data)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    this.showData()
                    this.show = 1
                } else {

                }
            })
        } else {
            return false
        }
    }

    //删除行
    removeModelRow(sel: any) {
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                this.data.splice(i, 1);
                this.data.forEach(function (arr, i) {
                    arr['level'] = i + 1
                })
            }
        }

    }

    //上移row
    upRow(sel: any) {
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                if (i == 0) {
                    break;
                }
                let reRow = this.data.splice(i - 1, 2)
                reRow.reverse()
                reRow[0]['level'] = (reRow[0]['level'] - 1)
                reRow[1]['level'] = (reRow[1]['level'] + 1)
                this.data.splice(i - 1, 0, reRow[0])
                this.data.splice(i, 0, reRow[1])
                break;
            }

        }
    }

    //下移row
    downRow(sel: any) {
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                if (i == this.data.length - 1) {
                    break;
                }
                let reRow = this.data.splice(i, 2)
                reRow.reverse()
                reRow[0]['level'] = (reRow[0]['level'] - 1)
                reRow[1]['level'] = (reRow[1]['level'] + 1)
                this.data.splice(i, 0, reRow[0])
                this.data.splice(i + 1, 0, reRow[1])
                break;
            }
        }
    }






    //新建模型关系
    newRaleModal() {

    }
    //获取模型类型
    //获取模型关系

    //切换模型关系展示方式
    relaTab(ind: number) {
        //ind为1是表格展示
        ind == 1 ? this.relaTabFlag = 1 : this.relaTabFlag = 2
    }
}