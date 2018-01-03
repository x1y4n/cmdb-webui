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
export class CmdbModuleNavComponent implements OnChanges, OnInit {

    //导航内容
    tabs: Array<any>

    //hover显示垃圾桶flag
    hoverID: string = ''
    hoverModel: string = ''

    //分组列表
    categorys: any;

    //选中第一层分组id
    selectParID: string = ''
    //选中第二层分组id
    selectCateID: string = ''
    //选中第三层id
    selectModelID: string = ''

    //收缩nav flag 第一层1 第二层2 1展开 0关闭
    ulShowF1: number = 0
    ulShowF2: number = 0
    //分组名称
    categoryInfo: any = {}

    //选中分层id
    ParentCategoryID: string = ''

    //新建分层
    newCatBtn1: boolean = true
    showNewCat1: boolean = false
    ParentCategoryName: string = ''
    //新建分组
    newCatBtn2: boolean = true
    showNewCat2: boolean = false
    categoryName: string;



    //新建修改模块信息
    modelInfo: object = {}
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
    iconGroupID: string = ''
    //组内icon
    iconInGroup: Array<any> = []


    //所有图标
    allIcons: object = {}

    //被选图标id
    iconSelID: string;
    //被选图标组id
    iconGrID: string;
    //上一只图标
    preIconID: string = ''

    //页面的高度自适应
    pageHeight: string

    //鼠标右键选中分组
    rightClickID: string = ''



    @Input()
    //接收父组件的值
    tabInfos: any;
    //传递tab改变给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {

        this.pageHeight = (document.documentElement.clientHeight - 90) + 'px'
        // let url = 'module/getModuleLsit.do?keyword='
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data["code"] == "000000") {
        //         this.tabs = data["data"]
        //     } else {
        //         console.log('接口不通啦')
        //     }

        // });
        this.searchModel()
        this.ulShowF1 = 0
        this.ulShowF2 = 0
        this.selectParID = ''
        this.selectCateID = ''
        this.selectModelID = ''
        this.tabInfos = ''
        this.tabChange.emit(this.tabInfos)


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
        window.onload = function () {
            document.oncontextmenu = function () {
                return false;
            }
        }


        this.getCategory()
        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = (document.documentElement.clientHeight - 80) + 'px'
                console.log(this.pageHeight);
            });

    }

    ngOnChanges() {
        let tempCategorys = null, modules = null;
        for (let i in this.tabs) {
            tempCategorys = this.tabs[i]['Children'];
            for (let j in tempCategorys) {
                let modules = tempCategorys[j]['Children'];
                for (let k in modules) {
                    if (modules[k]['moduleID'] == this.tabInfos) {
                        this.selectParID = this.tabs[i]['ParentCategoryID'];
                        this.selectCateID = tempCategorys[j]['CategoryID'];
                        this.selectModelID = this.tabInfos;
                        this.ulShowF1 = 1;
                        this.ulShowF2 = 1;
                    }
                }
            }
        }
    }



    //查询模型组列表/根据关键字搜索
    searchModel(keyword?: string) {
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        let url = 'module/getModuleLsit.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                if (this.keyword != '') {
                    for (let group of this.tabs) {
                        if (group['Children'] != []) {
                            //获取第一个组下的第一个模型id 第一组下没就找第二组
                            for (let modgroup of group['Children']) {
                                if (modgroup['Children'] != []) {
                                    this.tabInfos = ''
                                    this.tabInfos = modgroup['Children'][0]['moduleID']
                                    this.selectModelID = this.tabInfos
                                    this.ulShowF1 = 1
                                    this.ulShowF2 = 1
                                    this.selectCateID = modgroup.CategoryID
                                    this.selectParID = group.ParentCategoryID
                                    this.tabChange.emit(this.tabInfos)
                                }
                            }
                        }
                    }
                } else {
                    this.ulShowF1 = 0
                    this.ulShowF2 = 0
                    this.tabInfos = ''
                    this.selectParID = ''
                    this.selectCateID = ''
                    this.selectModelID = ''
                }
                // for (let group of this.tabs) {
                //     if (group['Children'] != []) {
                //         //获取第一个组下的第一个模型id 第一组下没就找第二组
                //         for (let modgroup of group['Children']) {
                //             if (modgroup['Children'] != []) {
                //                 this.tabInfos = ''
                // this.tabInfos = modgroup['Children'][0]['moduleID']
                // this.selectModelID = this.tabInfos
                // this.ulShowF1 = 0
                // this.ulShowF2 = 0
                // this.selectCateID = modgroup.CategoryID
                // this.selectParID = group.ParentCategoryID
                // this.tabChange.emit(this.tabInfos)
                // return
                // }
                // }
                //     }
                // }
                // this.ulShowF1 = 0
                // this.ulShowF2 = 0
                // this.tabInfos = ''
                // this.selectParID = ''
                // this.selectCateID = ''
                // this.selectModelID = ''
                // this.keyword = ''
            } else {
                console.log('接口不通啦')
            }

        });
    }

    //第一层par收缩手撸方法 改变选中样式
    togglePar(index: any) {
        if (index == this.selectParID) {
            this.ulShowF1 = 0
        } else {
            this.selectParID = index
            this.ulShowF1 = 1
        }
        // if (this.ulShowF1 == 0) {
        //     this.ulShowF1 = 1
        // } else {
        //     this.ulShowF1 = 0
        // }
    }

    //第二层tab收缩手撸方法 改变选中样式
    toggleTab(id2: any, id1: any) {
        this.selectParID = id1
        this.selectCateID = id2
        this.ulShowF1 = 1
        if (this.ulShowF2 == 0) {
            this.ulShowF2 = 1
        } else {
            this.ulShowF2 = 0
        }
        for (let i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == id1) {
                this.selectParID = id1
                for (let j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['CategoryID'] == id2) { this.selectCateID = id2 }
                }
            }
        }
    }

    //第三层tab收缩手撸方法 id发送给父 改变选中样式
    tabClick(tabInfos: any, id2: any) {
        this.tabChange.emit(tabInfos)
        this.selectCateID = id2
        for (let i in this.tabs) {
            if (this.tabs[i].ParentCategoryID == this.selectParID) {
                for (let j in this.tabs[i]['Children']) {
                    if (this.tabs[i]['Children'][j]['CategoryID'] == id2) {
                        for (let k in this.tabs[i]['Children'][j]['Children']) {
                            if (this.tabs[i]['Children'][j]['Children'][k]['moduleID'] == tabInfos) {
                                this.selectModelID = tabInfos
                            }
                        }
                    }
                }
            }
        }
    }

    //右键tab操作
    // rightClick(ind: number, tab: any) {
    //     //1 第一层 ParentCategoryID
    //     if (ind == 1) {
    //         this.rightClickID = tab.ParentCategoryID
    //         console.log(tab)
    //     } else {
    //         //2 第二层 CategoryID
    //         this.rightClickID = tab.CategoryID
    //         console.log(tab)
    //     }
    //     let curThis = this
    //     document.addEventListener("click", function () {
    //         curThis.rightClickID = '000'
    //     });
    // }

    //删除模型分组一二层
    deleteModule(id: string) {
        if (confirm('确定删除该模型分组吗')) {
            let url = 'module/deleteModuleCategory.do?categoryID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    toastr["success"]("删除分组成功", "提示：");
                    this.searchModel()
                } else {
                    toastr["error"](data.message, "提示：");
                }

            });
        } else {
            return
        }
    }

    //获取模型分组列表
    getCategory() {
        // let url = 'module/getModuleCategoryLsit.do?'
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data["code"] == "000000") {
        //         this.categorys = data["data"];
        //     } else {
        //         console.log('接口不通啦')
        //     }

        // });
        let url = 'module/getCategoryTree.do'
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
        this.flag1 = false
        this.flag2 = false
        if (ind == 1) {
            //新建
            this.modelTitle = '新建'
            this.iconSelID = ''
            this.iconGrID = '0'
            this.iconGroupID = '0'
            this.iconName = '无'
            this.ParentCategoryID = ''
            this.getCategory()
            this.getIconGroup()
            this.modelInfo = {
                "imageID": '',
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
            this.iconSelID = tab.imageID
            this.iconName = tab.imageName
            this.iconGrID = tab.imageGroupID
            this.iconGroupID = tab.imageGroupID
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
            for (let category of this.categorys) {
                for (let cat of category['Children']) {
                    if (cat['CategoryID'] == tab.categoryID) {
                        this.ParentCategoryID = cat['ParentCategoryID']
                        return
                    }
                }
            }
        }

    }

    //验证用户输入
    // checkmodule() {
    //  (keyup) = 'checkmodule()'
    //     console.log(this.modelInfo['moduleName'])
    //     console.log(this.modelInfo['moduleName'].toString().length)
    //     if(this.modelInfo['moduleName'].toString().length){}
    // }

    //保存新建或编辑的model
    saveModel() {
        //字母数字汉字下划线^[a-zA-Z0-9_\u4e00-\u9fa5]+$
        //字母数字下划线/^\w+$/
        this.modelInfo['imageID'] = this.iconSelID
        if (this.modelInfo['moduleName'] == '' || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.modelInfo['moduleName']))) {
            toastr["warning"]("请输入正确的模型名称", "新建模型");
            document.getElementsByName("moduleName")[0].focus();
            return false;
        } else if (this.ParentCategoryID == '' || this.ParentCategoryID == undefined) {
            toastr["warning"]("请选择模型分层", "新建模型");
            document.getElementsByName("ParentCategoryID")[0].focus();
            return false;
        } else if (this.modelInfo['categoryID'] == '' || this.modelInfo['categoryID'] == undefined) {
            toastr["warning"]("请选择模型分组", "新建模型");
            document.getElementsByName("categoryName")[0].focus();
            return false;
        } else if (this.modelInfo['imageID'] == '') {
            toastr["warning"]("请选择模型图标", "新建模型");
            document.getElementsByName('iconGroupName')[0].focus()
            return false;
        } else if (this.modelInfo['moduleNum'] == '' || !(/^\w+$/.test(this.modelInfo['moduleNum']))) {
            toastr["warning"]("请输入正确的模型编号", "新建模型");
            document.getElementsByName("moduleNum")[0].focus();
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
                        this.iconSelID = ''
                        this.iconGrID = '0'
                        this.iconGroupID = '0'
                        this.iconName = '无'
                        this.ParentCategoryID = ''
                        let url1 = 'module/getModuleLsit.do?keyword=' + ''
                        this.CmdbService.getDataByFullUrl(url1).subscribe(data => {
                            if (data["code"] == "000000") {
                                this.tabs = data["data"];
                            }
                        })
                        this.selectParID = data.data['parentCategoryID']
                        this.selectCateID = data.data['categoryID']
                        this.selectModelID = data.data['moduleID']
                        this.tabInfos = data.data['moduleID']
                        this.tabChange.emit(this.tabInfos)
                    } else {
                        toastr["error"](data['message'], "新建模型");

                    }

                });

            } else {
                //新建
                let url = 'module/createModule.do?'
                let params = 'module=' + JSON.stringify(this.modelInfo)
                this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                    if (data["code"] == "000000") {
                        toastr["success"]("保存模型成功", "新建模型");
                        $('#newOrEditModal').modal('hide')
                        this.modelInfo = {}
                        this.iconSelID = ''
                        this.iconGrID = '0'
                        this.iconGroupID = '0'
                        this.iconName = '无'
                        this.ParentCategoryID = ''
                        let url1 = 'module/getModuleLsit.do?keyword=' + ''
                        this.CmdbService.getDataByFullUrl(url1).subscribe(data => {
                            if (data["code"] == "000000") {
                                this.tabs = data["data"];
                            }
                        })
                        this.selectParID = data.data['parentCategoryID']
                        this.selectCateID = data.data['categoryID']
                        this.selectModelID = data.data['moduleID']
                        this.tabInfos = data.data['moduleID']
                        this.tabChange.emit(this.tabInfos)
                    } else {
                        toastr["error"](data['message'], "新建模型");
                    }
                });
            }
        }
    }

    //取消新建编辑模型
    cancelModel() {
        this.modelInfo = {}
        this.showNewCat1 = false
        this.newCatBtn1 = true
        this.showNewCat2 = false
        this.newCatBtn2 = true

    }


    //显示新增分层input 1分层 2分组
    showNewCategory(ind: number) {
        if (ind == 1) {
            this.ParentCategoryName = ''
            this.showNewCat1 = true
            this.newCatBtn1 = false
        } else {
            this.categoryInfo = {
                "categoryName": '',
                "ParentCategoryID": this.ParentCategoryID
            }
            this.showNewCat2 = true
            this.newCatBtn2 = false
        }
    }

    //取消新建 1 分层 2 分组
    cancelNewCategory(ind: number) {
        if (ind == 1) {
            this.ParentCategoryName = ''
            this.showNewCat1 = false
            this.newCatBtn1 = true
            $('#newCatModal1').modal('hide')
        } else {
            this.categoryInfo = {}
            this.showNewCat2 = false
            this.newCatBtn2 = true
            $('#newCatModal2').modal('hide')
        }
    }


    //新增分组 1 外层 2 第二层
    newCategory(ind: number) {
        let obj = {}
        if (ind == 1) {
            obj = {
                "categoryName": this.ParentCategoryName
            }
            if (obj['categoryName'] == '' || obj['categoryName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(obj['categoryName']))) {
                toastr["warning"]("请输入正确层名", "模型分层");
            } else {
                let url = 'module/addModuleCategory.do?'
                let params = 'category=' + JSON.stringify(obj)
                this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                    if (data["code"] == "000000") {
                        toastr["success"]("新建成功", "模型分层");
                        this.categoryInfo = {}
                        this.showNewCat1 = false
                        this.newCatBtn1 = true
                        this.getCategory()
                        this.searchModel()
                    } else {
                        toastr["error"](data['message'], "模型分层");
                    }

                });
            }
        } else {
            obj['categoryName'] = this.categoryInfo['categoryName']
            obj['parentCategoryID'] = this.ParentCategoryID
            if (obj['categoryName'] == '' || obj['categoryName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(obj['categoryName']))) {
                toastr["warning"]("请输入正确组名", "模型分组");
            } else {
                let url = 'module/addModuleCategory.do?'
                let params = 'category=' + JSON.stringify(obj)
                this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                    if (data["code"] == "000000") {
                        toastr["success"]("新建成功", "模型分组");
                        this.categoryInfo = {}
                        this.showNewCat2 = false
                        this.newCatBtn2 = true
                        this.getCategory()
                        this.searchModel()
                    } else {
                        toastr["error"](data['message'], "模型分组");
                    }

                });
            }
        }

    }

    //删除model
    delModel(params: any) {
        if (confirm('确定删除此模型吗？')) {
            let url = 'module/deleteModule.do?moduleID=' + params
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    toastr["success"]("删除成功", "模型分组");
                    this.searchModel()
                    this.ulShowF1 = 0
                    this.ulShowF2 = 0
                    this.selectParID = ''
                    this.selectCateID = ''
                    this.selectModelID = ''
                    this.tabInfos = ''
                    this.tabChange.emit(this.tabInfos)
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
                // this.iconGroupID = this.iconGroupInfo[0]['imageGroupID']
                this.getIcons()
            }
        })
    }

    //获取所有icon
    getIcons() {
        this.iconInGroup = []
        if (this.iconGroupID != undefined) {
            let url = 'moduleImage/getModuleImageList.do?imageGroupID=' + this.iconGroupID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.iconInGroup = data['data'][0]['Children']
                }
            })
        } else {
            return
        }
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


    //hover tab2 1 垃圾桶
    hoverTab12(ind: number, tab: any) {
        if (ind == 1) {
            this.hoverID = tab.ParentCategoryID
        } else if (ind == 2) {
            this.hoverID = tab.CategoryID
        }
    }
    //hover tab3 垃圾桶
    hoverTab3(tab3: any) {
        this.hoverModel = tab3.moduleID;
    }



    mouseoutf() {
        console.log('aaaaa')
        this.hoverModel = ''
        this.hoverID = ''
    }

}