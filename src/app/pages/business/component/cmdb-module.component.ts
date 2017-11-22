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
import { CmdbTabselectorComponent } from '../../../core/tabselector/component/cmdb-tabselector.component'
import { SelectInputComponent } from '../../../core/selectInput/component/select-input.component'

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

    //显示文件选择 1属性 2实例
    upFile1: boolean = false
    upFile2: boolean = false

    //创建模型关系
    newRelaData: object = {}

    //模型实例数据
    moduleInst: Array<any> = []
    moduleInstance: object = { "pageCount": 1, "currPage": 1, "rowCount": 0, "resultSet": [] }
    //模型实例Name
    moduleInstanceName: Array<any> = []
    //新建模型实例
    newModuleIns: object = {}
    //新建模型实例关系
    newModuleInsRela: object = {}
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
    relaIns: object = []
    //保存新建编辑实例
    saveInsArr: object = {}
    //编辑属性实例关系
    editAttrInsRela: Array<any> = []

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
    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) {
        this.isOninit = 1

    }

    ngOnInit() {
        this.pageHeight = (document.documentElement.clientHeight - 80) + 'px'
        this.tabHeight = document.documentElement.clientHeight - 135

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = (document.documentElement.clientHeight - 80) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 135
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
        if (this.tabInfos && this.tabInfos != undefined) {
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
            this.moduleInstance = []
            this.show = 2
            this.isOninit = 2
            this.newModInsFlag = 1
            this.relaTabFlag = 0
            this.topoGraphSelected = null
            this.moduleOrInstance = 'module'
            this.type = 'viewModule'
            this.showData()
            this.cancelEdit()
            this.getModuleRale()
            this.getmoduleInstance()
            this.getAllModule()
            this.getAllRela()
            this.getAttrGroup()
            this.upFile1 = false
            this.upFile2 = false
            this.show = 2
            this.selectPage = 1
        }
    }

    //显示模型属性数据
    showData() {
        this.moduleInstanceName = []
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.data = data['data'];
                if (this.data.length == 0) {
                    this.onlyNew = 2
                } else {
                    this.onlyNew = 1
                    for (let i in this.data) {
                        this.moduleInstanceName.push(this.data[i].attributesName)
                    }
                }
            } else {
            }

        });
        // this.data = data['data'];
    }

    //切换tab
    showOrNot(state: number) {

        state == 1 ? this.showData() : state == 2 ? this.getModuleRale() : (this.curPage = 1, this.showData(), this.getmoduleInstance())
        this.show = state
        this.upFile1 = false
        this.upFile2 = false
        this.selectPage = 1


    }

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
        } else {
            url = 'attributesGroup/addAttributesGroup.do?attributesGroupName=' + parm
        }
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
        if (this.saveRole == []) {
            toastr["warning"]("请选择相应用户", "属性分组");
        } else {
            let url = 'attributesGroup/modifyAttributesGroup.do?attributesGroupID=' + this.selGp
            let param = 'roleIDArray=' + this.saveRole.toString()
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
    }


    //退出编辑属性定义
    cancelEdit() {
        this.show = 1
        this.showData()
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
            "level": this.data.length + 1,
            "moduleID": this.tabInfos
        }
        this.data.push(obj)
    }

    //保存属性
    saveModelAttr() {
        let checkFlag = false
        for (let i in this.data) {
            if (this.data[i]['attributesName'] == '' || this.data[i]['attributesName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.data[i]['attributesName']))) {
                toastr["warning"]("请输入正确的属性名", "新增属性");
                document.getElementsByName("attributesName")[0].focus();
                return checkFlag = false
            } else if (this.data[i]['attributesType'] == '' || this.data[i]['attributesType'] == undefined) {
                toastr["warning"]("属性类型不可为空", "新增属性");
                document.getElementsByName("attributesType")[0].focus();
                return checkFlag = false
            } else {
                checkFlag = true
            }
        }
        if (checkFlag = true) {
            let url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfos + '&confirm=' + 0
            let params = '&attributes=' + JSON.stringify(this.data)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    toastr["success"]("保存属性成功", "新增属性");
                    this.showData()
                    this.show = 1
                } else if (data['code'] == '000002') {
                    //判断是否改动类型，确认修改类型后再发一次请求
                    if (confirm(data['message'])) {
                        let url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfos + '&confirm=' + 1
                        let params = '&attributes=' + JSON.stringify(this.data)
                        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                            if (data['code'] == '000000') {
                                toastr["success"]("保存属性成功", "新增属性");
                                this.showData()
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
    upRow(sel: any, ind: number) {
        if (ind == 1) {
            return false
        } else {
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
    }

    //下移row
    downRow(sel: any, ind: number) {
        if (ind == this.data.length) {
            return false
        } else {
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
    }



    //获取当前模型关系
    getModuleRale() {
        let url = 'ralationship/getModuleRalationshipList.do?selectedModuleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            this.relaData = data['data'];

            if (data["code"] == "000000") {
                if (this.relaData.length > 0) {
                    console.log(JSON.stringify(this.relaData))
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
                        if(nodeString.indexOf(nodeId)<0){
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
                        if(linkString.indexOf(linkID)>=0){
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
                        };
                        this.topoGraphSelected.topologyJson.push(element);
                    }
                    linkString = null;
                    console.log(JSON.stringify(this.topoGraphSelected));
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
            }
        })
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
        ind == 1 ? this.relaTabFlag = 1 : this.relaTabFlag = 2
    }



    //模型实例页分页
    pageChange(selectPage: any) {
        this.selectPage = Number(selectPage);
        this.getmoduleInstance()
    }

    //获取模型实例数据表
    getmoduleInstance() {
        //清空数组
        if (isNaN(this.selectPage)) {
            return
        } else {
            this.moduleInstance = []
            let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=10&pageNum=' + this.selectPage
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.moduleInst = data['data']
                    this.moduleInstance = data['data']['resultSet']
                    this.totalPage = data['data'].pageCount
                    this.curPage = data['data'].curPage
                }
            })
        }
    }

    //新建模型实例
    newModalInstance() {
        this.saveInsArr = {}
        this.newModInsFlag = 1
        this.newModuleIns = {}
        this.validInsFlag = ''
        this.newModuleIns = {
            "moduleID": this.tabInfos
        }
        this.relaIns = []
        //遍历出所有关联模型的id和模型的1对V等关系。拿着id去查关联模型下所有实例,拿到实例的名字
        for (let i in this.relaData) {
            let obj: object = {}
            obj['id'] = this.relaData[i]['ralationshipID']
            obj['name'] = this.relaData[i]['ralationshipModule']
            this.findInsById(this.relaData[i]['ralationshipModuleID'], this.relaData[i]['ralationshipModule'], this.relaData[i]['ralationshipID'])
        }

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
                    obj['id'] = data['data']['resultSet'][j]['ID']
                    obj['ralationshipID'] = ralashipID
                    arr[j] = obj
                    obj = []
                }
                this.relaIns[name] = arr
            } else {

            }
        })
        // console.log(this.relaIns)
    }


    //删除模型实例关系list
    delIns(id: number) {
        if (confirm('确定删除此实例吗?')) {
            let url = 'instance/deleteInstance.do?moduleID' + this.tabInfos + '&instanceID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("删除实例成功", "模型实例");
                    this.getmoduleInstance()
                } else {
                    toastr["error"](data['message'], "模型实例");
                }
            })

        }

        console.log(id)
    }
    //保存新建模型实例
    saveInstance(ind: number) {
        for (let rela of this.relaData) {
            if (rela['limitCoditionName'] == "N v 1" || rela['limitCoditionName'] == "1 v 1") {
                if (this.saveInsArr[rela['ralationshipID']] != undefined && this.saveInsArr[rela['ralationshipID']].length > 1) {
                    toastr["warning"]('该模型只能有一个实例与' + rela['ralationshipModule'] + '存在' + rela['ralationshipTypeName'] + '关系', "模型实例");
                    return false
                }
            }
        }
        if (ind == 1) {
            //新建实例
            //发送请求保存新建的实例
            let url = 'instance/addInstance.do?'
            let params = 'instance=' + JSON.stringify(this.newModuleIns) + '&relationship=' + JSON.stringify(this.saveInsArr)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    this.relaIns = []
                    toastr["success"]("新增实例成功", "模型实例");
                    $('#newModalInstance').modal('hide')
                    this.showData()
                    this.getmoduleInstance()
                } else {
                    toastr["error"](data['message'], "模型实例");
                    return false
                }
            })
        } else {
            //编辑实例
            console.log(this.editModuleIns)
            let url = 'instance/modifyInstance.do?moduleID=' + this.tabInfos
            let params = 'instance=' + JSON.stringify(this.editModuleIns) + '&relationship=' + JSON.stringify(this.saveInsArr)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("修改实例成功", "模型实例");
                    $('#editModalInstance').modal('hide')
                    this.showData()
                    this.getmoduleInstance()
                    this.editModuleIns = {}
                } else {
                    toastr["error"](data['message'], "模型实例");
                }
            })
        }
    }

    //编辑实例
    editInstance(ins: any) {
        this.saveInsArr = {}
        this.editModuleIns = {}
        this.newModInsFlag = 1
        this.validInsFlag = ''
        let url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + ins['ID']
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.editAttrInsRela = data['data']
                for (let attIns of this.editAttrInsRela) {
                    let arr = []
                    for (let i = 0; i < attIns['instance'].length; i++) {
                        arr[i] = attIns['instance'][i]['id']
                    }
                    this.saveInsArr[attIns['ralationshipID']] = arr
                }
            }
        })
        //遍历出对应id下所有实例
        for (let i in this.relaData) {
            let obj: object = {}
            obj['id'] = this.relaData[i]['ralationshipID']
            obj['name'] = this.relaData[i]['ralationshipModule']
            this.findInsById(this.relaData[i]['ralationshipModuleID'], this.relaData[i]['ralationshipModule'], this.relaData[i]['ralationshipID'])
        }


        for (let i in this.data) {
            this.editModuleIns[this.data[i]['instanceColumnName']] = ins[this.data[i]['attributesName']]
        }
        this.editModuleIns['instanceID'] = ins.ID
        console.log(this.editModuleIns)
    }

    //删除实例
    delInstance(id: number) {
        if (confirm('确定删除该实例？')) {
            let url = 'instance/deleteInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]("删除实例成功", "模型实例");
                    this.getmoduleInstance()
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
                    toastr["success"]("上传成功", "提示：");
                    this.showData()
                } else {
                    toastr["error"](data['message'], "提示：");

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
                    this.getmoduleInstance()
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

    //获取所有role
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

    //接受子组件的选中role
    getSelOpn(event: any) {
        if (event.length > 0) {
            this.saveRole = []
            for (let eve of event) {
                this.saveRole.push(eve['RoleID'])
            }
        } else {
            this.saveRole = []
        }
        // console.log('in' + event)
    }
    //接受子组件的选中raletionship
    getSelRale(event: any) {
        let arr = []
        if (event.length == 0) {
            this.saveInsArr = {}
        } else {
            for (let eve of event) {
                arr.push(eve['id'])
            }
            this.saveInsArr[event[0]['ralationshipID']] = arr

        }

    }
}