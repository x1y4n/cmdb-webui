import { Component, OnInit, Input, EventEmitter, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Jsonp } from '@angular/http';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { data } from '../data';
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

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private jsonp: Jsonp) { }



    ngOnInit() {
        // let url = 'http://192.168.1.158:9999/mockjsdata/3/getAttributesList';
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data["code"] == "000000") {
        //         this.data = JSON.parse(data["data"]);
        //     } else {
        //          console.log('接口不通啦')
        //     }

        // });
        this.showData()

    }

    ngOnChanges(changes: SimpleChanges) {
        console.log(changes);
    }


    //显示模型属性数据
    showData() {
        let url = 'http://192.168.1.158:9999/webserver/moduleAttributes/getAttributesList.do?moduleID=' 
        // + this.tabInfo.moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.data = data['data'];
            } else {
                console.log('接口不通啦')
            }

        });
        this.data = data['data'];
    }

    //切换tab
    showOrNot(state: number) {
        this.show = state
    }

    //新建属性定义
    addNewAttr() {
        let obj = {
            "attributesName": "",
            "attributesType": "短文本",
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
        // let params = Array<object>();
        // let obj =  {
        //     "level": 8,
        //     "IsRequired": true,
        //     "Isable": true,
        //     "Islabel": true,
        //     "ModuleID": 100000001,
        //     "attributesID": 200000008,
        //     "CreateUser": "rongquan",
        //     "CreateTime": "2017-09-01",
        //     "AttributesName": "",
        //     "Length": 'null',
        //     "IsCode": false,
        //     "AttributesType": "varchar"
        // }
        console.log(this.data)
        let url = 'http://192.168.1.158:9999/webserver/moduleAttributes/modifyAttributes.do?moduleID=' 
        // + this.data['moduleID'] + '&attributes=' + this.data;
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {

            } else {

            }

        })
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

}