import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { SimpleChange } from '@angular/core/src/change_detection/change_detection_util';
declare let config: any;
declare var toastr: any;
declare var $: any;
declare var swal: any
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
    modelInfo: Object = {}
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
    allIcons: Object = {}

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

    isUseable: any = '';

    //接收父组件的值
    @Input()
    tabInfos: any;

    //实例改变刷新树
    @Input()
    refreshTree: number

    webServer: any = config.webServer

    selectIsUseable: Array<any> = [
        {Useable: true, name: "可认领"},
        {Useable: false, name: "不可认领"},
    ]

    //传递tab改变给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()
    @Output()
    moduleInfoChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {

        this.pageHeight = (document.documentElement.clientHeight - 70) + 'px'
        // let url = 'module/getModuleList.do?keyword='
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
                this.pageHeight = (document.documentElement.clientHeight - 70) + 'px'
                console.log(this.pageHeight);
            });

    }

    ngOnChanges(change: SimpleChanges) {
        if (change['refreshTree'] && change['refreshTree'].previousValue != change['refreshTree'].currentValue) {
            let selectCateID = this.selectCateID
            let selectParID = this.selectParID
            let selectModelID = this.tabInfos
            let url = 'module/getModuleList.do?keyword=' + this.keyword
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.tabs = data["data"];
                    // if (this.keyword != '') {
                    this.selectModelID = selectModelID
                    this.ulShowF1 = 1
                    this.ulShowF2 = 1
                    this.selectCateID = selectCateID
                    this.selectParID = selectParID
                    this.tabInfos = selectModelID
                    return
                }
            });
        } else {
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
    }



    //查询模型组列表/根据关键字搜索
    searchModel(keyword?: string) {
        (keyword == '' || keyword == undefined) ? this.keyword = '' : this.keyword = keyword;
        let url = 'module/getModuleList.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tabs = data["data"];
                // if (this.keyword != '') {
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
                                return
                            }
                        }
                    }
                }
                // } else {
                //     this.ulShowF1 = 0
                //     this.ulShowF2 = 0
                //     this.tabInfos = ''
                //     this.selectParID = ''
                //     this.selectCateID = ''
                //     this.selectModelID = ''
                // }
            } else {

            }

        });
    }

    //第一层par收缩手撸方法 改变选中样式
    togglePar(index: any) {
        if (index == this.selectParID && this.ulShowF1 == 1) {
            this.ulShowF1 = 0
        } else {
            this.selectParID = index
            this.ulShowF1 = 1
        }
    }

    //第二层tab收缩手撸方法 改变选中样式
    toggleTab(id2: any, id1: any) {
        this.selectParID = id1
        if (this.selectCateID == id2 && this.ulShowF2 == 1) {
            this.ulShowF2 = 0
        } else {
            this.selectCateID = id2
            this.ulShowF2 = 1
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

    //删除模型分组一二层
    deleteModule(ind: number, id: string) {
        let curThis = this
        let name = ''
        ind == 1 ? name = '分层' : name = '分组'
        swal({
            title: '确定删除此' + name + '吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'module/deleteModuleCategory.do?categoryID=' + id
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data["code"] == "000000") {
                            swal("删除成功", "", "success");
                            curThis.searchModel()
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    });
                } else {
                    return
                }
            });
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
        $('#newOrEditModal').modal('show');
        if (ind == 1) {
            //新建
            this.isUseable = ''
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
                "isUsable": '',
                "createTime": new Date().valueOf(),
                "isSystemDefined": false,
                "moduleNum": '',
                "moduleName": '',
                "createUser": "admin",
                "categoryID": '',
                "parentID": 0,
                "isDeletable": false
            }
        } else if (ind == 2) {
            //编辑
            this.modelTitle = '编辑'
            this.isUseable = tab.isUsable
            this.iconSelID = tab.imageID
            this.iconName = tab.imageName
            this.iconGrID = tab.imageGroupID
            this.iconGroupID = tab.imageGroupID
            this.getCategory()
            this.getIconGroup()
            let index = tab.moduleName.lastIndexOf('(')
            this.modelInfo = {
                "imageID": tab.imageID,
                "isUsable": tab.isUsable,
                "isSystemDefined": tab.isSystemDefined,
                "moduleNum": tab.moduleNum,
                "moduleName": tab.moduleName.slice(0, index),
                "moduleID": tab.moduleID,
                "categoryID": tab.categoryID,
                "parentID": tab.parentID,
                "isDeletable": tab.isDeletable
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

    //模型编码生成方法
    modNum() {
        console.log(this.modelInfo)
        let url = ''
        let param = ''
        if (this.modelInfo['moduleName'] == '') {
            return
        }
        if (!this.modelInfo.hasOwnProperty('moduleID')) {
            //新建
            url = 'module/getModuleNum.do?'
            param = 'moduleName=' + this.modelInfo['moduleName']
        } else {
            url = 'module/getModuleNum.do?'
            param = 'moduleName=' + this.modelInfo['moduleName'] + '&moduleID=' + this.modelInfo['moduleID']
        }
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                this.modelInfo['moduleNum'] = data.data
            } else {
                swal("获取模型编码失败", data['message'], "error")
            }
        })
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
        console.log(this.isUseable)
        this.modelInfo['imageID'] = this.iconSelID
        this.modelInfo['isUsable'] = this.isUseable == 'false' ? false : true;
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
        } else if(this.isUseable === '' || this.isUseable == undefined) {
            toastr["warning"]("请选择模型是否可认领", "新建模型");
            document.getElementsByName('claimantChoice')[0].focus()
        } else{
            //有moduleID是编辑 反之是新建
            if (this.modelInfo.hasOwnProperty('moduleID')) {
                //编辑
                let url = ' module/updateModule.do?'
                let params = 'module=' + JSON.stringify(this.modelInfo)
                this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                    if (data["code"] == "000000") {
                        $('#newOrEditModal').modal('hide')
                        swal("保存模型成功", "", "success")
                        this.modelInfo = {}
                        this.iconSelID = ''
                        this.iconGrID = '0'
                        this.iconGroupID = '0'
                        this.iconName = '无'
                        this.ParentCategoryID = ''
                        let url1 = 'module/getModuleList.do?keyword=' + ''
                        this.CmdbService.getDataByFullUrl(url1).subscribe(data => {
                            if (data["code"] == "000000") {
                                this.tabs = data["data"];
                            }
                        })
                        this.selectParID = data.data['parentCategoryID']
                        this.selectCateID = data.data['categoryID']
                        this.selectModelID = data.data['moduleID']
                        this.tabInfos = data.data['moduleID']
                        this.ulShowF1 = 1
                        this.ulShowF2 = 1
                        this.tabChange.emit(this.tabInfos)
                        this.moduleInfoChange.emit(true);
                    } else {
                        swal("保存失败", data['message'], "error")

                    }

                });

            } else {
                //新建
                let url = 'module/createModule.do?'
                let params = 'module=' + JSON.stringify(this.modelInfo)
                this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                    if (data["code"] == "000000") {
                        $('#newOrEditModal').modal('hide')
                        swal("保存模型成功", "", "success")
                        this.modelInfo = {}
                        this.iconSelID = ''
                        this.iconGrID = '0'
                        this.iconGroupID = '0'
                        this.iconName = '无'
                        this.ParentCategoryID = ''
                        let url1 = 'module/getModuleList.do?keyword=' + ''
                        this.CmdbService.getDataByFullUrl(url1).subscribe(data => {
                            if (data["code"] == "000000") {
                                this.tabs = data["data"];
                            }
                        })
                        this.selectParID = data.data['parentCategoryID']
                        this.selectCateID = data.data['categoryID']
                        this.selectModelID = data.data['moduleID']
                        this.tabInfos = data.data['moduleID']
                        this.ulShowF1 = 1
                        this.ulShowF2 = 1
                        this.tabChange.emit(this.tabInfos)
                        this.moduleInfoChange.emit(true);
                        this.showNewCat1 = false
       
                    } else {
                        swal("保存失败", data['message'], "error")
                    }
                });
                // window.location.reload();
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
                        swal("新建成功", "模型分层", "success")
                        this.categoryInfo = {}
                        this.showNewCat1 = false
                        this.newCatBtn1 = true
                        this.getCategory()
                        this.searchModel()
                    } else {
                        swal("新建失败", data['message'], "error")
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
                        swal("新建成功", "模型分组", "success")
                        this.categoryInfo = {}
                        this.showNewCat2 = false
                        this.newCatBtn2 = true
                        this.getCategory()
                        this.searchModel()
                    } else {
                        swal("新建失败", data['message'], "error")
                    }

                });
            }
        }

    }

    //删除model
    delModel(params: any) {
        let curThis = this
        swal({
            title: '确定删除此模型吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'module/deleteModule.do?moduleID=' + params
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data["code"] == "000000") {
                            swal("删除成功", "", "success");
                            curThis.searchModel()
                            curThis.ulShowF1 = 0
                            curThis.ulShowF2 = 0
                            curThis.selectParID = ''
                            curThis.selectCateID = ''
                            curThis.selectModelID = ''
                            curThis.tabInfos = ''
                            curThis.tabChange.emit(curThis.tabInfos)
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    });
                } else {
                    return
                }
            });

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
                    if(data['data'][0]){
                        this.iconInGroup = data['data'][0]['Children']
                    }
                    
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