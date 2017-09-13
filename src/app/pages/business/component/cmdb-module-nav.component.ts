import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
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


    //分组列表
    categorys: any;

    //分组名称
    categoryName: string;
    categoryID: string;

    //新建分组
    showNewCat: boolean = false
    //新建分组btn
    newCatBtn: boolean = true

    //新建修改模块信息
    modelInfo: object = {}
    modelTitle: string = ''

    //模型列表关键字
    keyword: string = ''

    //初始化moduleID
    moduleID: string;

    //切换导航打开或关闭
    navShowFlag: boolean = false




    //传递tab改变给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        let url = 'module/getModuleLsit.do?keyword='
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                this.moduleID = this.tabs[1]['Children'][0]['moduleID']
                this.tabChange.emit(this.moduleID)
                console.log('moduleID' + this.moduleID)
            } else {
                console.log('接口不通啦')
            }

        });
        console.log('在这里')

        this.getCategory()
    }

    //切换tab发送给父
    tabClick(tabInfo: any, index: any) {
        $(`#${index}>ul`).css('display', 'block')
        this.tabChange.emit(tabInfo)
        console.log('nav' + tabInfo)
    }

    //获取模型组列表/根据关键字搜索
    searchModel(keyword?: string) {
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        let url = 'module/getModuleLsit.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                this.moduleID = this.tabs[1]['Children'][0]['moduleID']
                this.tabChange.emit(this.moduleID)
                console.log('moduleID' + this.moduleID)
                this.keyword = ''
            } else {
                console.log('接口不通啦')
            }

        });
    }

    //tab收缩手撸方法
    toggleTab(index: any) {
        if (!this.navShowFlag) {
            $(`#${index}>ul`).css('display', 'block')
            this.navShowFlag = true
        } else {
            $(`#${index}>ul`).css('display', 'none')
            this.navShowFlag = false
        }
    }

    //获取模型分组列表
    getCategory() {
        let url = 'module/getModuleCategoryLsit.do?'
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
        this.showNewCat = false
        if (ind == 1) {
            //新建
            this.modelTitle = '新建'
            this.getCategory()
            this.modelInfo = {
                "imageID": 0,
                "isUsable": false,
                "createTime": new Date().valueOf(),
                "isSystemDefined": false,
                "moduleNum": '',
                "moduleName": '',
                "createUser": "admin",
                "categoryID": '',
                "parentID": 0
            }

        } else if (ind == 2) {
            //编辑
            this.modelTitle = '编辑'
            this.getCategory()
            this.modelInfo = {
                "imageID": tab.imageID,
                "isUsable": tab.isUsable,
                "isSystemDefined": tab.isSystemDefined,
                "moduleNum": tab.moduleNum,
                "moduleName": tab.moduleName,
                "moduleID": tab.moduleID,
                "categoryID": tab.categoryID,
                "parentID": tab.parentID
            }
        }

    }

    //保存新建或编辑的model
    saveModel() {
        //字母数字汉字下划线/^[a-zA-Z0-9_\\/u4e00-\\/u9fa5]+$/
        //字母数字下划线/^\w+$/
        if (this.modelInfo['moduleName'] == '' || /^[a-zA-Z0-9_\\/u4e00-\\/u9fa5]+$/.test(this.modelInfo['moduleName'])) {
            alert('请输入正确的模型名称')
        } else if (this.modelInfo['moduleNum'] == '' || /^\w+$/.test(this.modelInfo['moduleName'])) {
            alert('请输入正确的模型编号')
        } else {
            //有moduleID是编辑 反之是新建
            if (this.modelInfo.hasOwnProperty('moduleID')) {
                //编辑
                let url = ' module/updateModule.do?'
                let params = 'module=' + JSON.stringify(this.modelInfo)
                this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                    if (data["code"] == "000000") {
                        alert('新建模型成功')
                        $('newOrEditModal').modal('hide')
                        this.modelInfo = {}
                        this.searchModel('')
                    } else {
                        console.log('接口不通啦')
                        this.modelInfo = {}
                    }

                });
                this.modelInfo = {}
            } else {
                //新建
                if (this.categoryID == '' || this.categoryID == undefined) {
                    alert('请选择模型分组')
                } else {
                    console.log(this.categoryID)
                    this.modelInfo['categoryID'] = this.categoryID
                    console.log(this.modelInfo)
                    let url = 'module/createModule.do?'
                    let params = 'module=' + JSON.stringify(this.modelInfo)
                    this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                        if (data["code"] == "000000") {
                            alert('新建模型成功')
                            $('newOrEditModal').modal('hide')
                            this.modelInfo = {}
                            this.searchModel('')
                        } else {
                            console.log('接口不通啦')
                            this.modelInfo = {}
                        }

                    });
                    this.modelInfo = {}
                }

            }
        }

    }

    //显示新增分组input
    showNewCategory() {
        this.showNewCat = true
        this.newCatBtn = false
    }
    //取消新建分组
    cancelNewCategory() {
        this.showNewCat = false
        this.newCatBtn = true
    }


    //新增分组
    newCategory() {
        let obj = {
            "categoryName": this.categoryName
        }
        if (obj['categoryName'] == '' || obj['categoryName'] == undefined) {
            alert('组名不可为空')
        } else {
            let url = 'module/addModuleCategory.do?'
            let params = 'category=' + JSON.stringify(obj)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    alert('新建分组成功')
                    this.getCategory()
                    this.showNewCat = false
                    this.newCatBtn = true
                } else {
                    console.log('接口不通啦')
                }

            });
        }
    }

    //删除model
    delModel(params: any) {
        console.log(params)
        if (confirm('确定删除此模型吗？')) {
            let url = 'module/deleteModule.do?moduleID=' + params
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    alert('删除成功')
                    this.searchModel('')
                } else {
                    console.log('接口不通啦')
                }

            });
        }
    }

    //选择图标
    chooseIcon() {

    }


}