import { Component, OnInit, Input, AfterViewInit, ComponentFactory, ComponentFactoryResolver, EventEmitter, Output, OnChanges, SimpleChanges, SimpleChange, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { Jsonp } from '@angular/http';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { ZorkPagingComponent } from '../../../core/paging/component/zork-paging.component';
import { ZorkTopoComponent } from '../../../core/topology/component/zork-topo.component'
import 'rxjs/Observable';
import { SelTableComponent } from '../../../core/selTable/component/sel-table.component'
import { MultipleSearchComponent } from '../../../core/dropdown/component/multiple-search.component'

declare var $: any;
declare var toastr: any;
@Component({

    selector: 'cmdb-module',
    templateUrl: '../view/cmdb-module.component.html',
    styleUrls: ['./style.css']
})
export class CmdbModuleComponent implements OnInit, OnChanges {

    @Output() event = new EventEmitter();
    // @ViewChild('dynSel', { read: ViewContainerRef })
    // protected dynSel: ViewContainerRef;

    uploader: FileUploader = new FileUploader({
        url: "moduleAttributes/importAttribute.do",
        method: "POST",
        allowedFileType: ['xls'],
        allowedMimeType: ['xls/xlsx'],
        removeAfterUpload: true,
        isHTML5: false,
        autoUpload: false
    });
    fileList: FileList

    //初始化页面
    isOninit: number = 1;
    //切换tab页面
    show: number = 1;
    isClickNode: boolean = false;
    //模型数据
    data: Array<any> = [{
        "attributesGroupID": 0,
        "attributesGroupName": '',
        "attributesID": 0,
        "attributesName": '',
        "attributesType": '',
        "createTime": 0,
        "createUser": '',
        "instanceColumnName": '',
        "isCode": false,
        "isRequired": false,
        "islabel": false,
        "issable": true,
        "length": '',
        "level": '',
        "moduleID": ''
    }]

    //全部模型数据包括不可用
    datas: Array<any> = [{
        "attributesGroupID": 0,
        "attributesGroupName": '',
        "attributesID": 0,
        "attributesName": '',
        "attributesType": '',
        "createTime": 0,
        "createUser": '',
        "instanceColumnName": '',
        "isCode": false,
        "isRequired": false,
        "islabel": false,
        "issable": true,
        "length": '',
        "level": '',
        "moduleID": ''
    }]


    //接父组件传来的tabid
    @Input()
    tabInfos: any;

    //属性列表为空时将编辑显示新建
    onlyNew: number = 1

    //模型属性分组
    attrGroup: Array<any> = []


    //关系列表展现方式 1为表格 2为图形
    relaTabFlag: number = 1

    //模型关系数据
    relaData: Array<any> = []
    //所有模型关系
    allRelaData: Array<any> = []
    //所有模型
    allModule: Array<any> = []
    //选中编辑的row
    relaSelRow: string = ''
    //编辑关系类型和分组
    editRelaFlag: boolean = false
    //修改后的关系类型 和 关系分组 id
    ralationshipTypeID: string = ''
    ralationshipGroupID: string = ''


    //显示文件选择 1属性 2实例
    upFile1: boolean = false
    upFile2: boolean = false

    //创建模型关系
    newRelaData: object = {}

    //模型实例数据
    moduleInst: Array<any> = []
    moduleInstance: any = { "pageCount": 1, "currPage": 1, "rowCount": 0, "resultSet": [] }
    //模型实例Name
    moduleInstanceName: Array<any> = []
    //这些没用
    //新建模型实例
    //newModuleIns: object = {}
    //新建模型实例关系
    //newModuleInsRela: object = {}
    //新建模型实例tab页
    newModInsFlag: number = 1
    //实例编辑模型
    editModuleIns: object = {}
    //验证实例输入
    validInsFlag: string = ''

    //模型实例分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1


    //页面的高度自适应
    pageHeight: string
    tabHeight: number


    //关联模型实例
    relaIns: any = []
    //保存新建编辑实例
    saveInsArr: object = {}
    //编辑属性实例关系
    editAttrInsRela: Array<any> = []
    //拼接数据传给子
    seled: Array<any> = []

    //保存属性分组对应role
    saveRole: Array<any> = []

    //实例拓扑/模型拓扑区分字段
    moduleOrInstance: string;
    topoGraphSelected: any;
    indicator: string;
    type: string;

    //获取role
    allRole: Array<any> = []
    //获取已关联的role
    selRole: Array<any> = []
    //新增属性分组showornot
    newAttrGroup: boolean = false
    //编辑属性分组showornot
    editAttrG: boolean = false
    //编辑属性组名
    editAGName: object = {}
    //选中属性组
    selGp: string = ''

    //所有关系分组
    allRelaGroup: Array<any> = []
    //选择所选关系分组
    selRelaGroup: string = ''
    //新增关系分组showornot
    newRelaGroup: boolean = false
    //编辑关系分组showornot
    editRelaG: boolean = false
    //编辑关系组名
    editRGName: object = {}
    //选中关系组
    selRelaGp: string = ''
    //获取关系role
    allRelaRole: Array<any> = []
    //获取已关联的role
    selRelaRole: Array<any> = []

    //类型名称
    typeName: string = ''
    //选择为下拉菜单时浮动框
    showOption: boolean = false
    //下拉菜单写数据
    optionData: object = {}
    optionEdit: Array<any> = []
    //所有下拉菜单数据数组 最终数据
    allOptionData: Array<any> = []
    //属性名字 optionData的key
    optionName: string = ''
    //属性名称修改前的值
    attrPreName: string = ''

    //选择为引用时浮动框
    showReference: boolean = false
    //获取所有模型信息
    allModuleInfo: any = {}
    //用户选择module
    attrModuleSel: any = {}
    //引用最终数据
    refData: Array<any> = []


    //实例下拉菜单最终数据
    selOptions: any = {}
    //实例引用数据
    insRefData: any = {}
    //实例引用的最终数据
    selRef: any = {}

    //拖动当前rowid
    curRowID: number


    //选中的row跳转实例详情

    nextAttrData: Array<any> = []

    selModuleID: string = ''
    selRowID: string = ''
    selRowName: string = ''
    attrData: Array<any> = []
    insData: Array<any>[]
    InsRela: Array<any> = []
    insAttrData: Array<any> = []
    insOrder: Array<any> = []//记顺序
    ind: number = 0
    selTableInfo: any = {}
    allTh: any = []
    //编辑或新建实例flag 新建0 编辑1
    insFlag: string = ''
    title: string = ''



    //当前模型所有信息
    allInfo: Array<any> = []
    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) {
        this.isOninit = 1

    }

    ngOnInit() {
        this.pageHeight = (document.documentElement.clientHeight - 100) + 'px'
        this.tabHeight = document.documentElement.clientHeight - 160

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = (document.documentElement.clientHeight - 100) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 160
                console.log(this.pageHeight);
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


    }


    //nav改变传递moduleID显示相应模型数据
    ngOnChanges() {
        if (this.tabInfos && this.tabInfos != undefined && this.tabInfos != '') {
            this.data = [{
                "attributesGroupID": 0,
                "attributesGroupName": '',
                "attributesID": 0,
                "attributesName": '',
                "attributesType": '',
                "createTime": 0,
                "createUser": '',
                "instanceColumnName": '',
                "isCode": false,
                "isRequired": false,
                "islabel": false,
                "issable": true,
                "length": '',
                "level": '',
                "moduleID": ''
            }]
            this.isOninit = 2
            this.moduleInstance = []
            if (this.isClickNode) {
                this.show = 2
                this.isClickNode = false
            } else {
                this.show = 1
            }
            this.newModInsFlag = 1
            this.relaTabFlag = 0
            this.topoGraphSelected = null
            this.moduleOrInstance = 'module'
            this.type = 'viewModule'
            this.relaSelRow = ''
            this.editRelaFlag = false
            this.showData()
            this.showDatas()
            this.cancelEdit()
            this.getModuleRale()
            this.getmoduleInstance()
            this.getAllModule()
            this.getAllRela()
            this.getAttrGroup()
            this.getAllRelaGroup()
            this.upFile1 = false
            this.upFile2 = false
            this.selectPage = 1
            this.editRelaFlag = false
        } else if (this.tabInfos == '' || this.tabInfos == undefined || !this.tabInfos) {
            this.isOninit = 1
        }
    }


    //模型属性数据 不包括不可用
    showData() {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(datas => {
            if (datas["code"] == "000000") {
                this.data = datas['data'];
            }
        })
    }

    //显示模型属性数据 包括不可用
    showDatas() {
        this.moduleInstanceName = []
        this.insRefData = {}
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos + '&includeDisabed=true'
        this.CmdbService.getDataByFullUrl(url).subscribe(datas => {
            if (datas["code"] == "000000") {
                this.datas = datas['data'];
                for (let i in this.datas) {
                    this.moduleInstanceName.push(datas['data'][i].attributesName)
                }
                this.allOptionData = []
                this.refData = []
                for (let par of datas['data']) {
                    if (par.attributesType == 'OPTION') {
                        let url = 'moduleAttributes/getAttributesOption.do?attributesID=' + par.attributesID
                        this.CmdbService.getDataByFullUrl(url).subscribe(datass => {
                            if (datass["code"] == "000000") {
                                let obj: any = {}
                                let str = datass['data'][0]['Value']
                                let arr1 = str.split(','); // [ab, c, de]
                                obj[par.attributesName] = arr1  //obj---key:attributesName value:[aa,ss,dd]
                                if (this.allOptionData.length > 0) {
                                    let flag: boolean = false
                                    for (let arrs of this.allOptionData) {
                                        if (arrs.hasOwnProperty(par.attributesName)) {
                                            flag = true
                                            break
                                        }
                                    }
                                    if (flag == false) {
                                        this.allOptionData.push(JSON.parse(JSON.stringify(obj)))
                                    }
                                } else {
                                    this.allOptionData.push(JSON.parse(JSON.stringify(obj)))
                                }
                                console.log(this.allOptionData)
                            } else {

                            }
                        })
                    } else if (par.attributesType == 'REFERENCE') {
                        url = 'module/getAllModuleList.do?selected=' + par.attributesID
                        this.CmdbService.getDataByFullUrl(url).subscribe(datas => {
                            if (datas["code"] == "000000") {
                                // this.allModuleInfo = data['data']
                                let obj: any = {}
                                this.allModuleInfo[par.attributesName] = datas['data']
                                for (let findId of datas['data']) {
                                    if (findId.selected == 1) {
                                        obj[par.attributesName] = findId['ModuleID'].toString()
                                        this.refData.push(obj)
                                    }
                                }


                            } else {

                            }
                        })
                        //实例取引用attrid发请求获取属性下引用模型中的实例                            
                        this.getInsRef(par)
                    }
                }

            } else {
            }

        });
        // this.data = data['data'];
    }

    //实例取引用attrid发请求获取属性下引用模型中的实例
    getInsRef(attr: any) {
        let url = 'moduleAttributes/getAttributesReference.do?attributesID=' + attr.attributesID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.insRefData[attr.instanceColumnName] = data.data
            }
        })
    }


    //切换tab
    showOrNot(state: number) {

        state == 1 ? this.showDatas() : state == 2 ? (this.getModuleRale(), this.cancelMouRela()) : state == 3 ? (this.curPage = 1, this.showDatas(), this.showData(), this.getmoduleInstance()) : (this.showOption = false, this.showReference = false)
        this.show = state
        this.upFile1 = false
        this.upFile2 = false
        this.selectPage = 1
        this.relaTabFlag = 1

    }


    //关系分组方法
    //获取所有关系分组
    getAllRelaGroup(moduleID?: string) {
        let url = ''
        if (moduleID && moduleID != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
        } else {
            url = 'ralationshipGroup/getRalationshipGroupList.do'
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data['data']
                if (this.allRelaGroup.length > 0) {
                    this.getAllRelaRole(this.allRelaGroup[0]['ralationshipGroupID'])
                }
                this.getAllRelaRole()
            }
        })
    }

    //获取所有关系分组不带role
    getRelaGroupSel(moduleID?: string) {
        let url = ''
        if (moduleID && moduleID != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
        } else {
            url = 'ralationshipGroup/getRalationshipGroupList.do'
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data['data']
            }
        })
    }

    //获取所有关系分组用的role
    getAllRelaRole(id?: string) {
        let url = ''
        if (id == undefined) {
            url = 'ralationshipGroup/getRole.do?'
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allRelaRole = data['data']
                }
            })
        } else {
            this.selRelaGp = id
            url = 'ralationshipGroup/getRole.do?ralationshipGroupID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.selRelaRole = data['data']
                }
            })
        }
    }

    //编辑关系分组
    editRelaGroup() {
        this.saveRole = []
        this.getAllRelaGroup()
    }

    //新增关系分组
    addRelaGroup() {
        this.newRelaGroup = true
    }

    //保存属性组名
    saveRGN(ind: number, parm?: any) {
        let url = ''
        if (ind == 2) {
            //编辑保存
            url = 'ralationshipGroup/modifyRalationshipGroupName.do?ralationshipGroupID=' + this.editRGName['RalationshipGroupID'] + '&ralationshipGroupName=' + this.editRGName['RalationshipGroupName']
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("保存关系组名成功", "关系分组");
                    this.editRelaG = false
                    this.getAllRelaGroup()
                } else {
                    toastr["error"](data['message'], "关系分组");
                }
            })
        } else {
            //新建保存
            url = 'ralationshipGroup/addRalationshipGroup.do?ralationshipGroupName=' + parm
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("保存关系组名成功", "关系分组");
                    this.newRelaGroup = false
                    this.getAllRelaGroup()
                    this.editRGName = {}
                } else {
                    toastr["error"](data['message'], "关系分组");
                }
            })
        }

    }

    //编辑关系分组名
    editRGN(params: any) {
        this.editRelaG = true
        this.editRGName = {
            RalationshipGroupID: params.ralationshipGroupID,
            RalationshipGroupName: params.ralationshipGroupName
        }
    }

    //退出编辑关系分组名
    cancelEditRGN() {
        this.editRGName = {}
        this.editRelaG = false
    }

    //保存关系分组
    saveRelaGp() {
        //当前关系id
        let arr = []
        for (let role of this.saveRole) {
            arr.push(role.RoleID)
        }
        let url = 'ralationshipGroup/modifyRalationshipGroup.do?ralationshipGroupID=' + this.selRelaGp
        let param = 'roleIDArray=' + arr.toString()
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]("关系分组修改成功", "关系分组");
                $('#editRelaGroup').modal('hide')
                this.getAllRelaGroup()
                this.saveRole = []
            } else {
                toastr["error"](data['message'], "关系分组")
            }
        })
        // }
    }

    //删除关系分组
    delRGN(params: any) {
        if (confirm('确定删除该分组？')) {
            let url = 'ralationshipGroup/deleteRalationshipGroup.do?ralationshipGroupID=' + params['ralationshipGroupID']
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("删除关系分组成功", "关系分组");
                    this.getAllRelaGroup()
                } else {
                    toastr["error"](data['message'], "关系分组");
                }
            })
        }
    }
    //关系分组结束



    //属性分组方法
    //获取模型属性分组
    getAttrGroup() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
                this.getAllRole(this.attrGroup[0]['attributesGroupID'])
                this.getAllRole()
            }
        })
    }

    //获取模型属性分组，实例点进去用的
    getAttrGroupSel() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
            }
        })
    }

    //获取所有属性分组用的role
    getAllRole(id?: string) {
        let url = ''
        if (id == undefined) {
            url = 'attributesGroup/getRole.do?'
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allRole = data['data']
                }
            })
        } else {
            this.selGp = id
            url = 'attributesGroup/getRole.do?attributesGroupID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.selRole = data['data']
                }
            })
        }
    }

    //编辑属性分组
    editAttrGroup() {
        this.saveRole = []
        this.getAttrGroup()
    }

    //新增属性分组
    addAttrGroup() {
        this.newAttrGroup = true
    }

    //保存属性组名
    saveAGN(ind: number, parm?: any) {
        let url = ''
        if (ind == 2) {
            //编辑保存
            url = 'attributesGroup/modifyAttributesGroupName.do?attributesGroupID=' + this.editAGName['attributesGroupID'] + '&attributesGroupName=' + this.editAGName['attributesGroupName']
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("保存属性组名成功", "属性分组");
                    this.editAttrG = false
                    this.getAttrGroup()
                    this.editAGName = {}
                } else {
                    toastr["error"](data['message'], "属性分组");
                }
            })
        } else {
            //新建保存
            url = 'attributesGroup/addAttributesGroup.do?attributesGroupName=' + parm
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]("保存属性组名成功", "属性分组");
                this.newAttrGroup = false
                this.getAttrGroup()
            } else {
                toastr["error"](data['message'], "属性分组");
            }
        })
    }

    //编辑属性分组名
    editAGN(params: any) {
        this.editAttrG = true
        this.editAGName = {
            attributesGroupID: params.attributesGroupID,
            attributesGroupName: params.attributesGroupName
        }
    }

    //退出编辑属性分组名
    cancelEditAGN() {
        this.editAGName = {}
        this.editAttrG = false
    }

    //保存属性分组
    saveAttrGp() {
        //当前属性id
        let arr = []
        for (let role of this.saveRole) {
            arr.push(role.RoleID)
        }
        let url = 'attributesGroup/modifyAttributesGroup.do?attributesGroupID=' + this.selGp
        let param = 'roleIDArray=' + arr.toString()
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]("属性分组修改成功", "属性分组");
                $('#editAttrGroup').modal('hide')
                this.getAttrGroup()
                this.saveRole = []
            } else {
                toastr["error"](data['message'], "属性分组")
            }
        })

    }

    //退出编辑属性定义
    cancelEdit() {
        this.show = 1
        this.showDatas()
    }

    //删除属性分组
    delAGN(params: any) {
        let url = 'attributesGroup/deleteAttributesGroup.do?attributesGroupID=' + params['attributesGroupID']
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]("删除属性分组成功", "属性分组");
                this.getAttrGroup()
            } else {
                toastr["error"](data['message'], "属性分组");
            }
        })
    }
    //属性分组结束








    //接受子组件的选中role
    getSelOpn(event: any) {
        this.saveRole = event
        console.log('in' + event)
    }



    //接受子组件的选中raletionship
    getSelRale(event: any) {
        // let arr = []
        // if (event.length == 0) {
        //     this.saveInsArr = {}
        // } else {
        //     for (let eve of event) {
        //         arr.push(eve['data']['ID'])
        //     }
        //     this.saveInsArr[event[0]['ralationshipID']] = arr
        // }
        this.saveRole = event
        console.log('in' + event)
    }



    //新建属性定义
    addNewAttr() {
        let obj = {
            "attributesName": '',
            "instanceColumnName": ' ',
            "attributesType": '',
            'attributesGroupID': 0,
            "attributesGroupName": "公共属性",
            "createTime": new Date().valueOf(),
            "createUser": "admin",
            "attributesID": '',
            "isCode": false,
            "isRequired": false,
            "islabel": false,
            "issable": true,
            "length": 0,
            "level": this.datas.length + 1,
            "moduleID": this.tabInfos
        }
        this.datas.push(obj)
    }

    //保存属性
    //@attributes @option @reference
    saveModelAttr() {
        //各种验证 checkFlag
        let checkFlag = false
        for (let i in this.datas) {
            if (this.datas[i]['attributesName'] == '' || this.datas[i]['attributesName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.datas[i]['attributesName']))) {
                toastr["warning"]("请输入正确的属性名", "新增属性");
                document.getElementsByName("attributesName")[0].focus();
                return checkFlag = false
            } else if (this.datas[i]['attributesType'] == '' || this.datas[i]['attributesType'] == undefined) {
                toastr["warning"]("属性类型不可为空", "新增属性");
                document.getElementsByName("attributesType")[0].focus();
                return checkFlag = false
            } else if (this.datas[i].attributesType == 'OPTION') {
                //判断类型为下拉菜单的属性 optionData不能为空
                let empFlag = false
                this.allOptionData.toString()
                for (let opt of this.allOptionData) {
                    if (opt.hasOwnProperty(this.datas[i].attributesName) && opt[this.datas[i].attributesName] != []) {
                        empFlag = true
                    }
                }
                if (!empFlag) {
                    toastr["warning"]("下拉菜单设置值不可为空", "新增属性");
                    return checkFlag = false
                }
            } else if (this.datas[i].attributesType == 'REFERENCE') {
                //此处判断引用空值情况
                let empFlag = false
                for (let ref of this.refData) {
                    if (ref.hasOwnProperty(this.datas[i].attributesName) && ref[this.datas[i].attributesName] != '') { // 有key且value不为空
                        empFlag = true
                    }
                }
                if (!empFlag) {
                    toastr["warning"]("引用设置值不可为空", "新增属性");
                    return checkFlag = false
                }
            } else {
                checkFlag = true
            }

        }
        if (checkFlag = true) {
            let url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfos + '&confirm=' + 0
            let params = '&attributes=' + JSON.stringify(this.datas) + '&option=' + JSON.stringify(this.allOptionData) + '&reference=' + JSON.stringify(this.refData)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    toastr["success"]("保存属性成功", "新增属性");
                    this.showData()
                    this.showDatas()
                    this.allOptionData = null
                    this.optionData = null
                    this.optionEdit = null
                    this.show = 1
                } else if (data['code'] == '000002') {
                    //判断是否改动类型，确认修改类型后再发一次请求
                    if (confirm(data['message'])) {
                        let url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfos + '&confirm=' + 1
                        let params = '&attributes=' + JSON.stringify(this.datas) + '&option=' + JSON.stringify(this.allOptionData) + '&reference=' + JSON.stringify(this.refData)
                        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                            if (data['code'] == '000000') {
                                toastr["success"]("保存属性成功", "新增属性");
                                this.showDatas()
                                this.showData()
                                this.allOptionData = null
                                this.optionData = null
                                this.optionEdit = null
                                this.show = 1
                            } else {
                                toastr["error"](data['message'], "新增属性");
                            }
                        })
                    } else {
                        return false
                    }
                } else {
                    toastr["error"](data['message'], "新增属性");
                }
            })
        } else {
            return false
        }
    }

    //删除行
    removeModelRow(sel: any) {
        for (let i = 0; i < this.allOptionData.length; i++) {
            if (this.allOptionData[i].hasOwnProperty(sel.attributesName))
                this.allOptionData.splice(i, 1)
        }
        this.datas.splice(sel['level'] - 1, 1)
        this.datas.forEach(function (arr, i) {
            arr['level'] = i + 1
        })

    }

    //当下拉框选择下拉菜单时候弹出框编辑选项信息 当选择引用时弹出下拉框
    modChangeOpt(selData: any) {
        // console.log(selOpt)
        if (selData.attributesType == 'OPTION') {
            this.typeName = '下拉菜单'
            this.showOption = true
            this.showReference = false
            this.optionName = selData.attributesName
            //判断是否新建
            // this.optionData[selData.attributesName] = ['']
            this.optionEdit = [{ value: '' }]
        } else if (selData.attributesType == 'REFERENCE') {
            this.typeName = '引用'
            //判断是否新建
            this.showOption = false
            this.showReference = true
            this.attrModuleSel[selData.attributesName] = ''
            this.optionName = selData.attributesName
            let url = 'module/getAllModuleList.do?selected=' + ''
            //发请求取所有模型
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    // this.allModuleInfo = data['data']
                    // let obj: any = {}
                    // obj[selData.attributesName] = data['data']
                    this.allModuleInfo[selData.attributesName] = data['data']
                } else {

                }
            })
        } else {
            this.showOption = false
            this.showReference = false
            for (let i = 0; i < this.refData.length; i++) {
                if (this.refData[i].hasOwnProperty(selData.attributesName)) {
                    this.refData.splice(i, 1)
                    return
                }
            }
            for (let j = 0; j < this.allOptionData.length; j++) {
                if (this.allOptionData[j].hasOwnProperty(selData.attributesName)) {
                    this.allOptionData.splice(j, 1)
                    return
                }
            }

        }

    }

    //增加一行row
    addOptRow() {
        // this.optionData[this.optionName].push('')
        this.optionEdit.push({ value: '' })

    }



    //编辑opt
    editOptOrRef(row: any) {
        if (row.attributesType == 'OPTION') {
            this.typeName = '下拉菜单'
            this.optionName = row.attributesName
            // this.cancelOption()
            this.showReference = false
            this.showOption = true
            this.optionEdit = []
            for (let data of this.allOptionData) {
                if (data.hasOwnProperty(row.attributesName)) {
                    //ii:["grrrrr", "ttttt"]
                    let obj = {}
                    for (let i = 0; i < data[this.optionName].length; i++) {
                        let newObj = new Object()
                        newObj['value'] = data[this.optionName][i]
                        this.optionEdit.push(newObj)
                    }
                    return
                }

            }

            //如果allOptionData中没有名称对应数据 发请求get 新建属性没有这种情况 只能是已有属性 发请求获取已有数据
            //获取已经有的下拉菜单自定义内容
            let url = 'moduleAttributes/getAttributesOption.do?attributesID=' + row.attributesID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    // this.optionData[row.attributesName] = data['data']['Value']
                    let obj = {}
                    for (let i = 0; i < data['data']['Value'].length; i++) {
                        obj['value'] = data['data']['Value'][i]
                        this.optionEdit.push(obj)
                    }
                } else {

                }
            })
        } else {
            //编辑ref 显示所有模型名称 查询的情况：
            // 1 新建属性不带id  
            // 2 新建后第二次改动 从refData中取value  
            // 3 已有属性改为ref类型后第二次改动 从refData中取value 
            // 4 本身是ref类型第一次改动 发请求 
            // 5 本身是ref类型第二次改动 从refData中取value
            this.typeName = '引用'
            this.showReference = true
            this.showOption = false
            this.optionName = row.attributesName
            for (let obj of this.allModuleInfo[row.attributesName]) {
                //取得selected为1的模型id 放到refData中初始化显示
                if (obj['selected'] == 1) {
                    this.attrModuleSel[row.attributesName] = obj.ModuleID
                }
            }
            // for (let obj of this.refData) {
            //     this.attrModuleSel = obj[row.attributesID]
            // }
            if (this.allModuleInfo.hasOwnProperty(row.attributesName)) {
                //已经有了就跳出方法
                return
            }
            //如果allModuleInfo中没有名称对应数据 发请求get 分新建和已有两种情况
            let url = ''
            if (row.attributesID == '') {
                //新建 发请求获取所有module信息
                url = 'module/getAllModuleList.do?selected=' + ''
            } else {
                url = 'module/getAllModuleList.do?selected=' + row.attributesID
            }
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    // this.allModuleInfo = data['data']
                    // let obj1: any = {}
                    // obj1[row.attributesName] = data['data']
                    this.allModuleInfo[row.attributesName] = data['data']
                } else {

                }
            })
        }
    }


    //选择引用模型 判断refData中有没有这个key
    chooseRef() {
        for (let ref of this.refData) {
            if (ref.hasOwnProperty(this.optionName)) {
                ref[this.optionName] = this.attrModuleSel[this.optionName]
                return
            }
        }
        let obj = {}
        obj[this.optionName] = this.attrModuleSel[this.optionName]
        this.refData.push(obj)
    }
    //移除一行数据
    removeOptRow(ind: number) {
        if (ind == 0) {
            return
        } else {
            // this.optionData[this.optionName].splice(ind, 1)
            this.optionEdit.splice(ind, 1)
        }
    }
    //取消浮动框 
    cancelOption() {
        if (this.showOption) {
            this.showOption = false
            // this.optionData[this.optionName] = []
            let arr = []
            for (let obj of this.optionEdit) {
                arr.push(obj.value)
            }
            // this.optionData[this.optionName] = []
            for (let obj of this.allOptionData) {
                if (obj.hasOwnProperty(this.optionName)) {
                    //已经存在的arr替换
                    obj[this.optionName] = arr
                    return
                }
            }
            //不存在的push
            let obj1: any = {}
            obj1[this.optionName] = arr
            this.allOptionData.push(obj1)
            // 引用
        } else if (this.showReference) {
            this.showReference = false
            // for(let obj of this.refData){
            //     if(obj.hasOwnProperty(this.optionName)){

            //     }
            // }
            // console.log(this.attrModuleSel)
            console.log(this.refData)
        }
    }
    //获取原来attrname值
    getPreName(preName: string, type: string) {
        console.log(preName)
        if (type == 'OPTION') {
            this.attrPreName = preName
        } else if (type == 'REFERENCE') {
            this.attrPreName = preName
        } else {
            return
        }
    }
    //获取现在attrname值
    getCurName(curName: string, type: string) {
        console.log(curName)
        if (type == 'OPTION') {
            for (let i = 0; i < this.allOptionData.length; i++) {
                if (this.allOptionData[i].hasOwnProperty(this.attrPreName)) {
                    let obj: any = {}
                    obj[curName] = this.allOptionData[i][this.attrPreName]
                    this.allOptionData.push(obj)
                    this.allOptionData.splice(i, 1)
                }
            }
        } else if (type == 'REFERENCE') {
            this.optionName = curName
            this.allModuleInfo[curName] = this.allModuleInfo[this.attrPreName]
            delete this.allModuleInfo[this.attrPreName]
            for (let i = 0; i < this.refData.length; i++) {
                if (this.refData[i].hasOwnProperty(this.attrPreName)) {
                    let obj: any = {}
                    obj[curName] = this.refData[i][this.attrPreName]
                    this.refData.push(obj)
                    this.refData.splice(i, 1)
                }
            }
        } else {
            return
        }
    }

    // //上移row
    // upRow(sel: any, ind: number) {
    //     if (ind == 1) {
    //         return false
    //     } else {
    //         for (let i = 0; i < this.data.length; i++) {
    //             if (this.data[i]['attributesID'] == sel.attributesID) {
    //                 if (i == 0) {
    //                     break;
    //                 }
    //                 let reRow = this.data.splice(i - 1, 2)
    //                 reRow.reverse()
    //                 reRow[0]['level'] = (reRow[0]['level'] - 1)
    //                 reRow[1]['level'] = (reRow[1]['level'] + 1)
    //                 this.data.splice(i - 1, 0, reRow[0])
    //                 this.data.splice(i, 0, reRow[1])
    //                 break;
    //             }
    //         }
    //     }
    // }

    // //下移row
    // downRow(sel: any, ind: number) {
    //     if (ind == this.data.length) {
    //         return false
    //     } else {
    //         for (let i = 0; i < this.data.length; i++) {
    //             if (this.data[i]['attributesID'] == sel.attributesID) {
    //                 if (i == this.data.length - 1) {
    //                     break;
    //                 }
    //                 let reRow = this.data.splice(i, 2)
    //                 reRow.reverse()
    //                 reRow[0]['level'] = (reRow[0]['level'] - 1)
    //                 reRow[1]['level'] = (reRow[1]['level'] + 1)
    //                 this.data.splice(i, 0, reRow[0])
    //                 this.data.splice(i + 1, 0, reRow[1])
    //                 break;
    //             }
    //         }
    //     }
    // }

    //拖动
    dragRow(ind: number) {  //起
        console.log('drag' + ind)
        this.curRowID = ind
    }
    dropRow(ind: number) {  //落
        if (ind == 0 || this.curRowID == 0) {
            toastr["warning"]('名称必须至于首位，不可移动', "提示：");
            return
        }
        console.log('drop' + ind)
        let toRow = this.datas[ind]
        let toLevel = this.datas[ind]['level']
        this.datas[ind]['level'] = this.datas[this.curRowID]['level']
        this.datas[this.curRowID]['level'] = toLevel
        this.datas[ind] = this.datas[this.curRowID]
        this.datas[this.curRowID] = toRow

    }
    dragoverRow(ind: number) {
        console.log('dragover' + ind)
        event.preventDefault()
    }



    //获取当前模型关系
    getModuleRale() {
        let url = 'ralationship/getModuleRalationshipList.do?selectedModuleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            this.relaData = data['data'];

            if (data["code"] == "000000") {
                if (this.relaData.length > 0) {
                    this.topoGraphSelected = {
                        "topologyJson": [{
                            "id": "module_" + this.relaData[0].selectedModuleID,
                            "parent": null,
                            "image": this.relaData[0].selectedModuleImagePath,
                            "state": "0",
                            "element": "node",
                            "name": this.relaData[0].selectedModule
                        }]
                    }
                    var nodeString = '';
                    var linkString = '';
                    for (let i = 0; i < this.relaData.length; i++) {
                        let element: any;
                        var nodeId = "module_" + (this.relaData[i].ralationshipModuleID == this.relaData[i].selectedModuleID ? this.relaData[i].ralationshipModuleID + "_self" : this.relaData[i].ralationshipModuleID);
                        if (nodeString.indexOf(nodeId) < 0) {
                            element = {
                                "id": nodeId,
                                "parent": null,
                                "image": this.relaData[i].ralationshipModuleImagePath,
                                "state": "0",
                                "element": "node",
                                "name": this.relaData[i].ralationshipModule
                            };
                            this.topoGraphSelected.topologyJson.push(element);
                        }
                        nodeString += nodeId;

                        var linkID = "link%%" + this.relaData[i].ralationshipID;
                        if (linkString.indexOf(linkID) >= 0) {
                            linkID += "_self";
                        }
                        linkString += linkID;
                        element = {
                            "id": linkID,
                            "name": this.relaData[i].ralationshipTypeName,
                            "arrow": this.relaData[i].ralationshipLevelName == "上级关系" ? "10" : "01",
                            "style": null,
                            "from": "module_" + this.relaData[i].selectedModuleID,
                            "to": "module_" + (this.relaData[i].ralationshipModuleID == this.relaData[i].selectedModuleID ? this.relaData[i].ralationshipModuleID + "_self" : this.relaData[i].ralationshipModuleID),
                            "element": "link",
                            "limitCoditionName": this.relaData[i].limitCoditionName,
                        };
                        this.topoGraphSelected.topologyJson.push(element);
                    }
                    linkString = null;
                    this.relaTabFlag == 0 || this.relaTabFlag == 2 ? this.relaTabFlag = 2 : this.relaTabFlag = 1;
                }
            } else {
                toastr["warning"]("获取当前模型关系出现异常！", "获取模型关系");
            }
        })



    }

    //获取所有模型关系类型
    getAllRela() {
        let url = 'ralationship/getRalationshipTypeList.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allRelaData = data['data']
            } else {

            }
        })
    }


    //更新当前选择的模型ID，切换拓扑显示内容，同时改变模型选择数及对应的属性和关系等内容
    getSelectedModuleID(selectedModuleID: any) {
        if (selectedModuleID.indexOf("module_") >= 0) {
            this.tabInfos = selectedModuleID.substring(7, selectedModuleID.length);
            this.event.emit(this.tabInfos);
            this.isClickNode = true;
        }
    }

    //获取所有模型
    getAllModule() {
        let url = 'module/getModuleCandidate.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allModule = data['data']
            } else {

            }
        })
    }


    //新建模型建关系
    newRela() {
        if (this.allRelaData.length > 0 && this.allModule.length > 0 && this.tabInfos != undefined) {
            this.newRelaData = {
                "ralationshipTypeID": this.allRelaData[0]['ralationshipTypeID'],
                "selectedModuleID": this.tabInfos,
                "ralationshipModuleID": this.allModule[0]['moduleName'],
                "ralationshipLevel": 0,
                "ralationshipGroupID": 0,
                "limitCodition": 0,
                "isSystemDefined": 'false'
            }
        } else {
            return false
        }
    }


    //保存新建模型间关系
    saveRela() {
        for (let modData of this.allModule) {
            if (modData.moduleName == this.newRelaData['ralationshipModuleID']) {
                this.newRelaData['ralationshipModuleID'] = modData.moduleID
            }
        }
        let url = 'ralationship/addModuleRalaitionship.do'
        let params = 'addJson=' + JSON.stringify(this.newRelaData)
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                $('#newRelaModal').modal('hide')
                toastr["success"]("新建模型关系成功", "模型关系");
                this.relaTabFlag = 0;
                this.getModuleRale()
            } else {
                toastr["error"](data['message'], "模型关系");
                for (let modData of this.allModule) {
                    if (modData.moduleID == this.newRelaData['ralationshipModuleID']) {
                        this.newRelaData['ralationshipModuleID'] = modData.moduleName
                    }
                }
            }
        })
    }

    //编辑模型建关系
    editMouRela(row: any) {
        this.editRelaFlag = true
        this.relaSelRow = row.ralationshipID
        this.ralationshipTypeID = row.ralationshipTypeID
        this.ralationshipGroupID = row.ralationshipGroupID
    }
    //保存模型间关系
    saveMouRela(row: any) {
        let obj = {
            ralationshipID: row.ralationshipID,
            ralationshipTypeID: this.ralationshipTypeID,
            ralationshipGroupID: this.ralationshipGroupID,
            selectedModuleID: this.tabInfos,
            ralationshipModuleID: row.ralationshipModuleID
        }
        let url = 'ralationship/modifyModuleRalaitionship.do'
        let params = 'modifyJson=' + JSON.stringify(obj)
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data["code"] == "000000") {
                this.getModuleRale()
                toastr["success"]("保存成功", "模型关系");
                this.editRelaFlag = false
                this.relaSelRow = ''
            } else {
                toastr["error"](data['message'], "模型关系");
            }
        })
    }
    //取消编辑
    cancelMouRela() {
        this.editRelaFlag = false
        this.relaSelRow = ''
        this.ralationshipTypeID = ''
        this.ralationshipGroupID = ''
    }
    //删除模型间关系
    deleteMouRela(id: any) {
        if (confirm('确定要删除该关系吗？')) {
            let url = 'ralationship/deleteModuleRalaitionship.do?ralationshipID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.getModuleRale()
                    toastr["success"]("删除成功", "模型关系");
                } else {
                    toastr["error"](data['message'], "模型关系");
                }
            })
        } else {
            return false
        }
    }

    //切换模型关系展示方式
    relaTab(ind: number) {
        //ind为1是表格展示
        this.getModuleRale();
        ind == 1 ? this.relaTabFlag = 1 : this.relaTabFlag = 2, this.editRelaFlag = false, this.editRelaFlag = false, this.relaSelRow = ''
    }



    //模型实例页分页
    pageChange(selectPage: any) {
        if (selectPage != undefined) {
            this.selectPage = Number(selectPage);
            this.getmoduleInstance()

        }
    }

    //获取模型实例数据表
    getmoduleInstance() {
        //清空数组
        // if (isNaN(this.selectPage)) {
        //     return
        // } else {
        // this.moduleInstance = []
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=10&pageNum=' + this.selectPage
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.moduleInst = data['data']
                this.moduleInstance = data['data']['resultSet']
                this.totalPage = data['data'].pageCount
                this.curPage = data['data'].currPage
            }
        })
        // }
    }





    //导入 1属性 2实例
    importModule(ind: number, flag: boolean, event: any) {
        if (ind == 1) {
            this.upFile1 = flag
            this.fileList = event.target.files
            console.log(this.fileList)
        } else if (ind == 2) {
            //实例
            this.upFile2 = flag
            this.fileList = event.target.files
        }
    }
    //隐藏上传btn
    disUploadBtn(ind: number, flag: boolean) {
        if (ind == 1) {
            this.upFile1 = flag
        } else {
            this.upFile2 = flag
        }
    }
    // 定义事件，上传文件     
    uploadfile(ind: number) {
        let file: File = this.fileList[0];
        let formData = new FormData();
        formData.append('file', file, file.name);


        // 开始上传     
        if (ind == 1) {
            let url = 'moduleAttributes/importAttribute.do?moduleID=' + this.tabInfos
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("上传成功", "导入提示：");
                    this.showDatas()
                    this.upFile1 = false
                    $('#closeUpload1').click()
                } else {
                    toastr["error"](data['message'], "导入提示：");

                    this.upFile1 = false
                    $('#closeUpload1').click()
                }
            })
        } else {
            //实例
            let url = 'instance/importInstance.do?moduleID=' + this.tabInfos
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("上传成功", "导入提示：");
                    this.selectPage = 1
                    this.showDatas()
                    this.upFile2 = false
                    this.getmoduleInstance()
                    $('#closeUpload2').click()
                } else {
                    toastr["error"](data['message'], "导入提示：");
                    this.upFile2 = false
                    $('#closeUpload2').click()
                }
            })
        }

    }



    //导出 1属性 2实例
    exportModule(ind: number) {
        if (ind == 1) {
            let url = 'moduleAttributes/exportAttribute.do?moduleID=' + this.tabInfos
            this.CmdbService.getFileByFullUrl(url)
                .subscribe(Response => {
                    console.log(Response)
                    if (Response['code'] == undefined) {
                        var blob = new Blob([Response], { type: "application/vnd.ms-excel;charset=utf-8" });
                        var objectUrl = URL.createObjectURL(blob);
                        window.open(objectUrl)
                    } else {
                        toastr["error"](Response['message'], "导出提示：");
                    }
                })
        } else {
            //实例
            let url = 'instance/exportInstance.do?moduleID=' + this.tabInfos
            this.CmdbService.getFileByFullUrl(url)
                .subscribe(Response => {
                    console.log(Response)
                    if (Response['code'] == undefined) {
                        var blob = new Blob([Response], { type: "application/vnd.ms-excel;charset=utf-8" });
                        var objectUrl = URL.createObjectURL(blob);
                        window.open(objectUrl)
                    } else {
                        toastr["error"](Response['message'], "导出提示：");
                    }
                })
        }
    }

    //下载模板 1属性 2实例
    downLoadSimple(ind: number) {
        if (ind == 1) {
            let url = 'moduleAttributes/downloadAttribute.do'
            this.CmdbService.getFileByFullUrl(url)
                .subscribe(Response => {
                    if (Response['code'] == undefined) {
                        var blob = new Blob([Response], { type: "application/vnd.ms-excel;charset=utf-8" });
                        var objectUrl = URL.createObjectURL(blob);
                        window.open(objectUrl)
                    } else {
                        toastr["error"](Response['message'], "下载模板提示：");
                    }
                })
        } else {
            //实例
            let url = 'instance/downloadInstanceTemplate.do?moduleID=' + this.tabInfos
            this.CmdbService.getFileByFullUrl(url)
                .subscribe(Response => {
                    if (Response['code'] == undefined) {
                        var blob = new Blob([Response], { type: "application/vnd.ms-excel;charset=utf-8" });
                        var objectUrl = URL.createObjectURL(blob);
                        window.open(objectUrl)
                    } else {
                        toastr["error"](Response['message'], "下载模板提示：");
                    }
                })
        }
    }



    ////实例啊实例
    /*获取当前模型所有数据  
  带insID为编辑实例 返回数据中instance select中true则为已关联实力 要在table中展示
  不带则为新建实例 instance中所有select均为false table数据为空
  */
    getAllModuleInfo(insId?: string) {
        let url = ''
        if (insId != undefined) {
            //编辑
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + insId
        } else {
            //新建
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.allInfo = data.data
            }
        })
    }

    //新建模型实例
    newModalInstance() {
        this.getAllModuleInfo()
        this.title = '新建'
        this.insFlag = '0'
        this.saveInsArr = {}
        this.editModuleIns = {}
        this.newModInsFlag = 1
        this.validInsFlag = ''
        this.ind = 0
        this.getAllRelaGroup(this.tabInfos)
        this.selTableInfo = {}
        this.allTh = {}
        this.insOrder = []
        this.selOptions = {}
        this.selRef = {}
        // let url = 'ralationship/getModuleRalationshipList.do?selectedModuleID=' + this.tabInfos
        // this.CmdbService.getDataByFullUrl(url).subscribe(data => {
        //     if (data['code'] == '000000') {
        //         this.editAttrInsRela = data['data']
        //         for (let attIns of this.editAttrInsRela) {
        //             let arr = []
        //             if (attIns['instance'] == []) {
        //                 this.saveInsArr[attIns['ralationshipID']] = ''
        //                 attIns.instance = {
        //                     data: {
        //                         ID: ''
        //                     }
        //                 }

        //             } else {
        //                 for (let i = 0; i < attIns['instance'].length; i++) {
        //                     arr[i] = attIns['instance'][i]['id']
        //                     // attIns['instance']['data']['ID'] = attIns['instance'][i]['id']
        //                     attIns.instance[i] = {
        //                         data: {
        //                             ID: attIns['instance'][i]['id']
        //                         },
        //                         name: attIns['instance'][i]['name'],
        //                         ralationshipID: attIns['instance'][i]['ralationshipID']
        //                     }
        //                 }
        //                 let id = attIns['ralationshipID']
        //                 this.saveInsArr[id] = arr
        //                 console.log(this.editAttrInsRela)
        //             }
        //         }
        //     }
        // })


        //遍历出对应id下所有实例
        // for (let i in this.relaData) {
        //     let obj: object = {}
        //     obj['id'] = this.relaData[i]['ralationshipID']
        //     obj['name'] = this.relaData[i]['ralationshipModule']
        //     this.findInsById(this.relaData[i]['ralationshipModuleID'], this.relaData[i]['ralationshipModule'], this.relaData[i]['ralationshipID'])
        // }
        // //遍历出所有关联模型的id和模型的1对V等关系。拿着id去查关联模型下所有实例,拿到实例的名字
        // for (let i in this.relaData) {
        //     let obj: object = {}
        //     obj['id'] = this.relaData[i]['ralationshipID']
        //     obj['name'] = this.relaData[i]['ralationshipModule']
        //     this.findInsById(this.relaData[i]['ralationshipModuleID'], this.relaData[i]['ralationshipModule'], this.relaData[i]['ralationshipID'])
        // }


        // for (let i in this.data) {
        //     this.editModuleIns[this.data[i]['instanceColumnName']] = []
        //     if (this.data[i]['attributesType'] == 'OPTION') {
        //         this.selOptions[this.data[i]['instanceColumnName']] = []
        //     } else if (this.data[i]['attributesType'] == 'REFERENCE') {
        //         this.selRef[this.data[i]['instanceColumnName']] = []
        //     }
        // }
        // this.editModuleIns['instanceID'] = ''
        // // this.selOptions[ins.instanceColumnName] = this.editModuleIns[ins.instanceColumnName]
        // console.log(this.editModuleIns)

    }

    //根据模型id查实例
    findInsById(id: any, name: any, ralashipID: any) {
        let url = 'instance/queryInstance.do?moduleID=' + id + '&pageSize=99999&pageNum=1'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                var arr: any[] = []
                for (let j in data['data']['resultSet']) {
                    let obj: object = []
                    obj['name'] = data['data']['resultSet'][j]['名称']
                    obj['data'] = data['data']['resultSet'][j]
                    obj['ralationshipID'] = ralashipID
                    obj['moduleID'] = id
                    arr[j] = obj
                    obj = []
                }
                this.relaIns[name] = arr
            } else {

            }
        })
        console.log(this.relaIns)
    }


    //删除模型实例关系list
    delIns(id: number) {
        if (confirm('确定删除此实例吗?')) {
            let url = 'instance/deleteInstance.do?moduleID' + this.tabInfos + '&instanceID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("删除实例成功", "模型实例");
                    console.log(this.curPage)
                    this.pageChange(this.curPage)
                } else {
                    toastr["error"](data['message'], "模型实例");
                }
            })

        }

        console.log(id)
    }
    //保存新建模型实例
    saveInstance(ind: number) {
        let curP = this.selectPage
        for (let rela of this.relaData) {
            // 0 1v1  1 1vN  2 Nv1  3 NvN
            if (rela['limitCodition'] == 0 || rela['limitCodition'] == 2) {
                if (this.saveInsArr[rela['ralationshipID']] != undefined && this.saveInsArr[rela['ralationshipID']].length > 1) {
                    toastr["warning"]('该模型只能有一个实例与' + rela['ralationshipModule'] + '存在' + rela['ralationshipTypeName'] + '关系', "模型实例");
                    return false
                }
            }
        }
        if (this.title == '新建') {
            Object.assign(this.editModuleIns, this.selRef, this.selOptions)
            //新建实例
            //发送请求保存新建的实例
            let url = 'instance/addInstance.do?moduleID=' + this.tabInfos
            let params = 'instance=' + JSON.stringify(this.editModuleIns) + '&relationship=' + JSON.stringify(this.saveInsArr)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    this.relaIns = []
                    toastr["success"]("新增实例成功", "模型实例");
                    $('#NewOrEditModalInstance').modal('hide')
                    this.showDatas()
                    this.selectPage = 1
                    this.getmoduleInstance()
                    this.moduleInstance = []
                } else {
                    toastr["error"](data['message'], "模型实例");
                    return false
                }
            })
        } else {
            //编辑实例
            Object.assign(this.editModuleIns, this.selRef, this.selOptions)
            // console.log(this.editModuleIns)
            let url = 'instance/modifyInstance.do?moduleID=' + this.tabInfos
            let params = 'instance=' + JSON.stringify(this.editModuleIns) + '&relationship=' + JSON.stringify(this.saveInsArr)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("修改实例成功", "模型实例");
                    $('#NewOrEditModalInstance').modal('hide')
                    this.showDatas()
                    this.curPage = curP
                    this.getmoduleInstance()
                    // this.pageChange(curP)
                    this.editModuleIns = {}
                } else {
                    toastr["error"](data['message'], "模型实例");
                }
            })
        }
    }

    //编辑实例
    editInstance(ins: any) {
        this.getAllModuleInfo(ins.ID)
        this.insFlag = '1'
        this.title = '编辑'

        this.saveInsArr = {}
        this.editModuleIns = {}
        this.newModInsFlag = 1
        this.validInsFlag = ''
        this.ind = 0
        this.getRelaGroupSel(this.tabInfos)
        this.selTableInfo = {}
        this.allTh = {}
        this.insOrder = []
        this.selOptions = {}
        this.selRef = {}

        for (let i in this.data) {
            this.editModuleIns[this.data[i]['instanceColumnName']] = ins[this.data[i]['attributesName']]
            if (this.data[i]['attributesType'] == 'OPTION') {
                this.selOptions[this.data[i]['instanceColumnName']] = ins[this.data[i]['attributesName']]
            } else if (this.data[i]['attributesType'] == 'REFERENCE') {
                // this.selRef[this.data[i]['instanceColumnName']] = ins[this.data[i]['attributesName']]
                for (let obj of this.insRefData[this.data[i]['instanceColumnName']]) {
                    if (ins[this.data[i]['attributesName']] == obj.Name) {
                        this.selRef[this.data[i]['instanceColumnName']] = obj.ID
                    }
                }
            }
        }
        this.editModuleIns['instanceID'] = ins.ID
        // this.selOptions[ins.instanceColumnName] = this.editModuleIns[ins.instanceColumnName]
        console.log(this.editModuleIns)
    }

    //删除实例
    delInstance(id: number, ind: number) {
        let curP = this.selectPage
        if (confirm('确定删除该实例？')) {
            let url = 'instance/deleteInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("删除实例成功", "模型实例");
                    if (curP == 1) {
                        this.curPage = 1
                        this.pageChange(1)
                    } else if (ind % 10 == 1) {
                        this.curPage = curP - 1
                        this.pageChange(curP - 1)
                    }
                    this.showDatas()
                } else {
                    toastr["error"](data['message'], "模型实例");
                    return false
                }
            })
        }
    }

    //实例验证
    validateIns(param: any, val: string) {
        console.log(param, val)
        //验证数字
        if (param.attributesType == 'INTEGER') {
            ((/^[0-9]*$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID
        } else {
            ((/^-?\d+\.\d+$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID
        }
    }

    //实例下拉菜单选择 key：instanceColumnName  value：选中value
    changeOpt(row: any) {
        console.log(this.selOptions)
    }

    //实例引用选择 key：instanceColumnName  value：选中的ins id
    changeRef(row: any) {
        console.log(this.selRef)
    }

    //获取实例信息 双击后调用
    getSelIns(data: any) {
        //console.log(data)
        this.newModInsFlag = 1
        this.insAttrData = data
        this.getNextAttrData(data.private_moduleID)
        this.getRelaGroupSel(data.private_moduleID)
        let param = {
            ID: data.private_id,
            名称: data['名称'],
            moduleID: data.private_moduleID,
            insAttrData: data
        }
        this.getInsInfo(param)
        this.insOrder.push(param)
        this.ind += 1
    }
    //子发送来的双击row的id
    clickInsInfo(data: any) {
        this.ind = 0
        this.newModInsFlag = 1
        let param = {
            ID: data.private_id,
            名称: data['名称'],
            moduleID: data.private_moduleID,
            insAttrData: data
        }
        // this.getSelIns(data)
        this.insAttrData = data
        this.getNextAttrData(data.private_moduleID)
        $('#NewOrEditModalInstance').modal('hide')
        $('#relaDetail').modal('show')
        this.getInsInfo(param)
        this.getRelaGroupSel(data.private_moduleID)
        this.insOrder.push(param)
        this.ind += 1
    }
    //得到点进去的实例信息
    getInsInfo(data: any) {
        console.log(data)
        this.selRowID = data.ID
        this.selRowName = data['名称']
        this.selModuleID = data.moduleID
        this.getAttrData(this.selModuleID)
        console.log(this.selRowID)
        this.getAttrGroupSel()
        this.getInsRela(this.selModuleID, data.ID)
    }

    //获取实例关系
    getInsRela(moduleID: string, insID: string) {
        let curThis = this
        let url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + insID
        curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                curThis.InsRela = data['data']
                for (let arr of curThis.InsRela) {
                    if (arr['instance'].length > 0) {
                        let newArr = []
                        for (let insArr of arr['instance']) {
                            //let param1 = curThis.findInsByIds(arr['ralationshipModuleID'], insArr['private_id'], arr.ralationshipID)
                            if (insArr['private_selected']) {
                                newArr.push(insArr)
                            }
                        }
                        this.selTableInfo[arr['ralationshipID']] = newArr
                        if (newArr.length > 0) {
                            let param2 = curThis.getAttrData(arr['ralationshipModuleID'], arr.ralationshipID)
                        }
                    }
                }

            } else {
                toastr["error"](data['message'], '提示：');

            }
        })

    }


    //根据模型id查实例
    // findInsByIds(moduleID: string, insID: string, relaID: string) {
    //     let url = 'instance/queryInstance.do?moduleID=' + moduleID + '&instanceID=' + insID + '&pageSize=99999&pageNum=1'
    //     this.CmdbService.getDataByFullUrl(url).subscribe(data => {
    //         if (data['code'] == '000000') {
    //             this.selTableInfo[relaID] = data['data']['resultSet']
    //         } else {
    //             toastr["error"](data['message'], '提示：');
    //         }
    //     })
    //     // console.log(this.relaIns)
    // }

    //获取模型下数据 获取th
    getAttrData(moduleID: string, relaID?: string) {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data['data'];
                if (relaID != undefined) {
                    let obj = {}
                    this.allTh[relaID] = data['data']
                }

            } else {
                toastr["error"](data['message'], '提示：');
            }

        });
        // this.data = data['data'];
    }


    //获取点进去后模型下属性列表
    getNextAttrData(moduleID: string) {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.nextAttrData = data['data'];
            } else {
                toastr["error"](data['message'], '提示：');
            }

        });
        // this.data = data['data'];
    }




    //返回记住顺序
    backIns() {
        if (this.ind < 0) {
            return
        }
        //判断顺序变量长度 为0说明要展示当前模型下实例 不为0继续查非当前下模型实例

        if (this.ind == 1) {
            // this.getInsInfo(this.insOrder[this.ind - 1])
            // this.insOrder.splice(this.ind - 1, 1)
            this.getRelaGroupSel(this.tabInfos)
            $('#relaDetail').modal('hide')
            //回到最初的实例
            $('#NewOrEditModalInstance').modal('show')
            this.newModInsFlag = 1
            this.ind = 0
            this.insOrder = []

        } else {
            this.ind = this.ind - 1
            this.getInsInfo(this.insOrder[this.ind - 1])
            this.selRowName = this.insOrder[this.ind - 1]['名称']
            this.getNextAttrData(this.insOrder[this.ind - 1].moduleID)
            this.insAttrData = this.insOrder[this.ind - 1].insAttrData
            this.getInsRela(this.insOrder[this.ind - 1].moduleID, this.insOrder[this.ind - 1].ID)
            this.getRelaGroupSel(this.insOrder[this.ind - 1]['moduleID'])
            this.insOrder.splice(this.ind, 1)
        }

    }

    // 不点返回，直接点右上角x，也需要清除记录
    removeInsOrder() {
        this.ind = 0
        this.insOrder = []
    }

    //获取selTable选中数据
    getRelaData(data: any) {
        console.log(data)
        if (data.data.length > 0) {
            this.saveInsArr[data.id] = []
            for (let obj of data.data) {
                this.saveInsArr[data.id].push(obj.private_id)
            }
        } else {
            this.saveInsArr[data.id] = []
        }
    }

}