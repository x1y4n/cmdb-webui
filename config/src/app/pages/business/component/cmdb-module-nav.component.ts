import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { data } from '../data2';
import { cat } from '../data3';
declare let config: any;
declare var $: any
declare var grafana: any
@Component({
    selector: 'cmdb-module-nav',
    templateUrl: './../view/cmdb-module-nav.component.html',
    styles: [`
    
    `]
})
export class CmdbModuleNavComponent {

    //导航内容
    tabs: Array<any>
    tabss: Array<any>

    //分组列表
    categorys: any;

    //分组名称
    categoryName: string;

    //新建修改模块信息
    modelInfo: object = {
        "imageID": '',
        "isUsable": false,
        "createTime": 1504073332000,
        "isSystemDefined": false,
        "moduleNum": '',
        "moduleName": '',
        "createUser": "admin",
        "categoryID": '',
        "parentID": 0
    }
    modelTitle: string = ''

    //传递tab改变给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {

        this.tabs = data['data']
        console.log(this.tabs)

        // this.tabss = this.tabs.filter(function(item:any){
        //     return item =='Children';
        // })
        for (let tabss of this.tabs) {
            this.tabss = tabss['Children']
            // this.tabss.push(tabss['Children'])
        }
        console.log(this.tabss)
        // this.getRowData(this.tabss)
        this.getCategory()
    }

    //切换tab发送给父
    tabClick(tabInfo: any) {
        this.tabChange.emit(tabInfo)
    }

    //获取模型组列表/根据关键字搜索
    searchModel(keyword: string) {

    }


    //  getRowData(basedata: any) {
    //     let rootHtml = `
    //        <div class="hor-menu ">
    //             <ul  class="nav navbar-nav list-inline">`;
    //     if (basedata != null) {
    //         basedata.forEach((rodata: any) => {
    //             let Feildsicon = rodata["Feilds"]["Icon"];
    //             let ico = (Feildsicon == undefined || Feildsicon == "") ? "fa fa-envelope-o" : Feildsicon;
    //             let htmlData =
    //                 `<li class="classic-menu-dropdown"  routerLinkActive="active">
    //                 <a data-hover="megamenu-dropdown" data-close-others="true">
    //                     <i class="${ico}"></i>
    //                     <span class="title">${rodata["TreeNodeName"]}</span>
    //                     <span class="caret"></span>
    //                 </a>
    //                 ${this.getChildrenData(rodata["Children"])}
    //             </li>`;
    //             rootHtml += htmlData;
    //         });
    //     }
    //     return rootHtml + `</ul></div>`;
    // }

    // getChildrenData(children: any) {
    //     let ChiHtml = "";
    //     if (children != null) {
    //         ChiHtml += ` <ul class="dropdown-menu pull-left" style="left:5px">`;
    //         children.forEach((data: any) => {
    //             if(children[0].Feilds.CommandText){
    //                 let clazz: any = data["Feilds"]["CommandText"].split('/')[1]
    //                 if (clazz.indexOf('%%') != -1) {
    //                     clazz = clazz.split('%%')[0]
    //                 }
    //             }
    //             ChiHtml +=
    //                 `<li  [ngClass]="{'dropdown-submenu':${(data['Children']||[]).length != 0}}" routerLinkActive="active">
    //                     <a  routerLink="${data['Feilds']['CommandText']}">
    //                         <i class="icon-docs"></i>
    //                         <span class="title">${data['TreeNodeName']}</span>
    //                     </a>`;
    //             if (data["Children"] != null) {
    //                 ChiHtml += this.getChildrenData(data["Children"]);
    //             }
    //             ChiHtml += "</li>";
    //         });
    //         ChiHtml += "</ul>";
    //     }
    //     return ChiHtml;
    // }


    //tab收缩手撸方法
    toggleTab(index: any) {
        console.log(index)
        $(`#${index}>ul`).toggle()
    }

    //获取模型分组列表
    getCategory() {
        let url = 'http://192.168.1.158:9999/webserver/module/getModuleCategoryLsit.do?'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.categorys = data["data"];
            } else {
                console.log('接口不通啦')
            }

        });
    }

    //新建或者编辑model
    newOrEditModal(ind: number, tab?: any) {
        if (ind == 1) {
            //新建
            this.modelTitle = '新建'
            this.getCategory()
            this.modelInfo = {
                "imageID": '',
                "isUsable": false,
                "createTime": 1504073332000,
                "isSystemDefined": false,
                "moduleNum": '',
                "moduleName": '',
                "createUser": "admin",
                "categoryID": '',
                "parentID": 0
            }
        } else {
            //编辑
            this.modelTitle = '编辑'
            this.modelInfo = {
                "imageID": tab.imageID,
                "isUsable": tab.isUsable,
                "isSystemDefined": tab.isSystemDefined,
                "moduleNum": "tab.moduleNum",
                "moduleName": tab.moduleName,
                "moduleID": tab.moduleID,
                "categoryID": tab.categoryID,
                "parentID": tab.parentID
            }

        }

    }

    //保存新建或编辑的model
    saveModel() {
        console.log(this.modelInfo)
        //有moduleID是编辑 反之是新建
        if (this.modelInfo.hasOwnProperty('moduleID')) {
            //编辑
            let url = ' http://192.168.1.158:9999/webserver/module/createModule.do?'
            let params = 'module=' + this.modelInfo
            this.CmdbService.postHttpData(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    alert('新建模型成功')
                } else {
                    console.log('接口不通啦')
                }

            });
        } else {
            let url = 'http://192.168.1.158:9999/webserver/module/createModule.do?'
            let params = 'module=' + this.modelInfo
            this.CmdbService.postHttpData(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    alert('新建模型成功')
                } else {
                    console.log('接口不通啦')
                }

            });
        }


    }

    //新增分组
    newCategory() {
        let url = 'http://192.168.1.158:9999/webserver/module/addModuleCategory.do?category=' + this.categoryName
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                alert('新建分组成功')
                this.getCategory()
            } else {
                console.log('接口不通啦')
            }

        });
    }

    //删除model
    delModel(params: any) {
        console.log(params.categoryID)
        let url = 'http://192.168.1.158:9999/webserver/module/deleteModule.do?moduleID=' + params.categoryID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                alert('删除成功')
            } else {
                console.log('接口不通啦')
            }

        });
    }

}