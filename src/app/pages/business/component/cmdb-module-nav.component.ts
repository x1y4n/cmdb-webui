import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var toastr: any;
declare var $: any
@Component({
    selector: 'cmdb-module-nav',
    templateUrl: './../view/cmdb-module-nav.component.html',
    styleUrls: ['./style.css']
})
export class CmdbModuleNavComponent implements OnChanges {

    //导航内容
    tabs: Array<any>


    //分组列表
    categorys: any;

    //选中模型分组id
    selectCateID: string = ''
    //选中模型id
    selectModelID: string = ''
    //收缩nav flag
    ulShowFlag: number
    ulShowFlagtype: number = 1;
    //分组名称
    categoryName: string;
    categoryID: string;

    //新建分组
    showNewCat: boolean = false
    //新建分组btn
    newCatBtn: boolean = true

    //新建修改模块信息
    modelInfo: any = {}
    modelTitle: string = ''

    //模型列表关键字
    keyword: string = ''

    //初始化moduleID
    moduleID: string;

    //切换导航打开或关闭
    navShowFlag: boolean = false


    //输入字段提醒
    flag1: boolean = false
    flag2: boolean = false

    //新建模型图标名字
    iconName: string = '未选择图标'

    //icon分组Info
    iconGroupInfo: string
    //icon组ID
    iconGroupID: number
    //组内icon
    iconInGroup: Array<any> = []


    //所有图标
    allIcons: object = {}

    //被选图标id
    iconSelID: string;
    //上一只图标
    preIconID: string = ''

    //页面的高度自适应
    pageHeight: string




    @Input()
    //接收父组件的值
    tabInfos: any;
    //传递tab改变给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {

        this.pageHeight = (document.documentElement.clientHeight - 100) + 'px'
        let url = 'module/getModuleLsit.do?keyword='
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"]
            } else {
                console.log('接口不通啦')
            }

        });
        toastr.options = {
            "closeButton": true,
            "debug": true,
            "positionClass": "toast-bottom-right",
            "onclick": null,
            "showDuration": "1000",
            "hideDuration": "1000",
            "timeOut": "5000",
            "extendedTimeOut": "1000",
            "showEasing": "swing",
            "hideEasing": "linear",
            "showMethod": "fadeIn",
            "hideMethod": "fadeOut"
        }


        this.getCategory()
        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = (document.documentElement.clientHeight - 100) + 'px'
                console.log(this.pageHeight);
            });

    }

    ngOnChanges() {
        for (let i in this.tabs) {
            for (let j in this.tabs[i]['Children']) {
                if (this.tabs[i]['Children'][j]['moduleID'] == this.tabInfos) {
                    this.ulShowFlagtype = 0;
                    this.ulShowFlag = this.tabs[i]['CategoryID'];
                }
            }
        }
        this.selectModelID = this.tabInfos;
    }

    //切换tab发送给父 改变选中样式
    tabClick(tabInfos: any, index: any) {
        this.tabChange.emit(tabInfos)
        for (let i in this.tabs) {
            if (this.tabs[i].CategoryID == index) {
                this.selectCateID = index
                for (let j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['moduleID'] == tabInfos) { this.selectModelID = tabInfos }
                }
            }
        }
    }

    //获取模型组列表/根据关键字搜索
    searchModel(keyword?: string) {
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        let url = 'module/getModuleLsit.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];

                this.keyword = ''
            } else {
                console.log('接口不通啦')
            }

        });
    }

    //tab收缩手撸方法 改变选中样式
    toggleTab(index: any) {
        if (this.ulShowFlag == index) {
            if (this.ulShowFlagtype == 0) {
                this.ulShowFlagtype = 1;
            } else {
                this.ulShowFlagtype = 0;
            }
        } else {
            this.ulShowFlag = index
            this.ulShowFlagtype = 0;
        }
        this.selectCateID = index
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
        this.flag1 = false
        this.flag2 = false
        if (ind == 1) {
            //新建
            this.modelTitle = '新建'
            this.iconSelID = ''
            this.iconName = '未选择图标'
            this.getCategory()
            this.getIconGroup()
            this.modelInfo = {
                "imageID": 0,
                "isUsable": false,
                "createTime": new Date().valueOf(),
                "isSystemDefined": false,
                "moduleNum": '',
                "moduleName": '',
                "createUser": "admin",
                "categoryID": this.categorys[0].categoryID,
                "parentID": 0
            }

        } else if (ind == 2) {
            //编辑
            this.modelTitle = '编辑'
            this.iconSelID = tab.imageID
            this.iconName = tab.imageName
            this.getCategory()
            this.getIconGroup()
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
        //字母数字汉字下划线^[a-zA-Z0-9_\u4e00-\u9fa5]+$
        //字母数字下划线/^\w+$/
        this.modelInfo['imageID'] = this.iconSelID
        if (this.modelInfo['moduleName'] == '' || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.modelInfo['moduleName']))) {
            toastr["warning"]("请输入正确的模型名称", "新建模型");
            document.getElementsByName("moduleName")[0].focus();
            return false;
        } else if (this.modelInfo['moduleNum'] == '' || !(/^\w+$/.test(this.modelInfo['moduleNum']))) {
            toastr["warning"]("请输入正确的模型编号", "新建模型");
            document.getElementsByName("moduleNum")[0].focus();
            return false;
        } else if (this.modelInfo['imageID'] == '') {
            toastr["warning"]("请选择模型图标", "新建模型");
            document.getElementsByName('iconGroupName')[0].focus()
            return false;
        } else {
            //有moduleID是编辑 反之是新建
            if (this.modelInfo.hasOwnProperty('moduleID')) {
                //编辑
                let url = ' module/updateModule.do?'
                let params = 'module=' + JSON.stringify(this.modelInfo)
                this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                    if (data["code"] == "000000") {
                        $('#newOrEditModal').modal('hide')
                        toastr["success"]("保存模型成功", "新建模型");
                        this.modelInfo = {}
                        this.searchModel('')
                    } else {
                        toastr["error"](data['message'], "新建模型");
                        this.modelInfo = {}
                    }

                });
                this.modelInfo = {}
            } else {
                //新建
                if (this.modelInfo['categoryID'] == '' || this.modelInfo['categoryID'] == undefined) {
                    toastr["warning"]("请选择模型分组", "新建模型");
                    document.getElementsByName("categoryName")[0].focus();
                    return false;
                } else {
                    let url = 'module/createModule.do?'
                    let params = 'module=' + JSON.stringify(this.modelInfo)
                    this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                        toastr["success"]("保存模型成功", "新建模型");
                        if (data["code"] == "000000") {
                            $('#newOrEditModal').modal('hide')
                            this.modelInfo = {}
                            this.searchModel('')
                        } else {
                            toastr["error"](data['message'], "新建模型");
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
        this.categoryName = ''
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
            toastr["warning"]("组名不可为空", "模型分组");
        } else {
            let url = 'module/addModuleCategory.do?'
            let params = 'category=' + JSON.stringify(obj)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    toastr["success"]("组名不可新建分组成功为空", "模型分组");
                    this.getCategory()
                    this.searchModel()
                    this.showNewCat = false
                    this.newCatBtn = true
                } else {
                    toastr["error"](data['message'], "模型分组");
                }

            });
        }
    }

    //删除model
    delModel(params: any) {
        if (confirm('确定删除此模型吗？')) {
            let url = 'module/deleteModule.do?moduleID=' + params
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    toastr["success"]("删除成功", "模型分组");
                    this.searchModel('')
                } else {
                    toastr["error"](data['message'], "模型分组");
                }

            });
        }
    }

    //获取所有icon组
    getIconGroup() {
        let url = 'moduleImage/getModuleImageGroups.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.iconGroupInfo = data['data']
                this.iconGroupID = this.iconGroupInfo[0]['imageGroupID']
                this.getIcons()
            }
        })
    }

    //获取所有icon
    getIcons() {
        this.iconInGroup = []
        let url = 'moduleImage/getModuleImageList.do?imageGroupID=' + this.iconGroupID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.iconInGroup = data['data'][0]['Children']
            }
        })
    }

    //选择图标
    chooseIcon(id: string, param: string) {
        this.iconSelID = id
        this.iconName = param
        $(`#${id}`).addClass('selIcon')
        if (this.preIconID != '') {
            $(`#${this.preIconID}`).removeClass('selIcon')
        }
        this.preIconID = id
        console.log(this.iconSelID)
    }


}