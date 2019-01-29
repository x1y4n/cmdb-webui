import { Component, OnInit, OnChanges, Output, Input, EventEmitter, AfterViewInit, OnDestroy, SimpleChanges, ElementRef, ViewChild, ViewRef, ViewChildren, QueryList } from '@angular/core'
import { debounce } from 'lodash';
import { Observable } from 'rxjs/Observable';

import * as XLSX from 'xlsx';

import { Serializer } from '@angular/compiler';
import { forEach } from '@angular/router/src/utils/collection';

import { relationTree } from './relation-tree.component'

import { CmdbService } from '../../../core/service/cmdb-service.service'
import { jsonParse } from '../../maintain/cmdb-JSONparse.pipe';



declare var $: any;
declare var config: any;
declare var toastr: any;
declare var swal: any;

@Component({
    selector: "refer-relationship",
    templateUrl: "../view/refer-relationship.component.html",
    styleUrls: ['./style.css',
        `.float_header {
        position: relative;
        top: expression(eval(this.parentElement.parentElement.parentElement.scrollTop-2));
        background-color: #5D7B9D;
        color: White;
        font-weight: bold;
        height: 20px;
        z-index: 2;
        }
        .table tbody tr td{
            font-size: 12px;
            padding:5px
        }
        .table thead tr th{
            font-size: 12px;
            padding:5px
        }
    `],


})

export class referRelationshipComponent implements OnInit, OnChanges {

    topoLable:string;

    topoDiscription: string;

    // consumeGraphID: number;

    isSubmit:number;

    currentLable: Array<any> = [];
    type: string;

    @Input()
    pageHeight: number

    @Input()
    consumeGraphType: number

    @ViewChild('mainScreen') elementView: ElementRef;
    viewWidth: number;


    //分页使用
    currentPage: number = 1; //当前页
    endPage: number = 1 //结束页
    pageLength: number = 1 //页长

    ishow: boolean = false
    // 获取模型列表
    moduleList: Array<any> = []

    loadingList: boolean = true;  //正在加载中的列表

    //获取属性列表，获取实例的属性
    attributeList: Array<any> = []

    // 选中模型的ID
    ModuleID: any = -1;

    // 模型对应的数据库的表名
    ModuleIDAndTableName: string = '-1'

    
    ModuleTableName: string = ""

    attributeID: any = -1;

    instanceList: Array<any> = []

    instanceID: string | number = -1

    relationshipModuleList: Array<any> = []

    isShowDownList: boolean = false

    isOpenList: any = {
        up: false,
        down: false
    };

    moduleNodeInfo: Object  //当前的模型信息

    relationshipModuleName: Array<any> = []

    firstModuleName: string = ''

    detailRelationList: Array<any> = []

    detailRelationListArray: Array<any> = []

    ralationshipLevel: number = 1

    queryModuleID: number = -999
    constructor(private CmdbService: CmdbService) {

    }

    @Input()
    consumeGraphID: number;

    @Input()
    topoGraphSelected: any

    selectedModuleName: string = ''

    isInit: boolean = false;

    @Input()
    selectedOption: number

    isShare: boolean = false

    @Input()
    topoName: string
    //   instanceName: string
    ngOnInit() {

        // 初始化时获取所有的模型，
        this.getModuleList()
        let url = `maintainGroup/getMaintainGroupList.do`
        let param = `inThisGroup=true&pageSize=9999`
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {

                //所有的模型列表
                this.consumeList = data.data.resultSet
                var id = [];

                for (var i = 0; i < this.consumeList.length; i++) {
                    id.push(this.consumeList[i].maintainGroupID)
                }
                var oMuneIcon = $("#consume").select2({
                    width: "100%",
                    multiple: true,
                });
                oMuneIcon.val(id).trigger("change")
            }
        })
        console.log('relationShipModule', this.relationshipModuleName);
        // let relationshipModuleName = [];
    }


    ngOnChanges() {
        this.initQueryRelationship()

    }
    // 获取模型接口 ralationship/getModuleRalationshipList.do?selectedModuleID=83
    // 获取实例的接口 instance/queryInstance.do?moduleID=118&pageSize=160&pageNum=1
    // 获取关系模型接口 instance/getRelationshipedInstance.do?moduleID=101&instanceID=6
    // 获取查询关系实例接口 consumeGraph/getCurInstanceRelation.do

    pageChange(e: any) {
        if (this.currentModuleInfo) {
            this.currentPage = e
            if (this.queryModuleResult && this.queryModuleResult.length == 2) {
                // this.fuzzySearch(this.currentModuleInfo)
            }
        }
    }

    initQueryRelationship() {
        this.isInit = true
        let { instanceObjectJson, topologyJson } = this.topoGraphSelected

        if (topologyJson !== '') {
            instanceObjectJson = JSON.parse(instanceObjectJson)[0]
            this.ralationModuleInfo = instanceObjectJson
            this.count = this.ralationModuleInfo.length >= 2 ? this.ralationModuleInfo.length - 1 : 1
            topologyJson = JSON.parse(topologyJson)
            this.resultSearch = this.detailRelationListArray = this.revealRelation(topologyJson)
            let arr = instanceObjectJson.filter((val: any) => val.ralationShipID == null)[0]
            this.ModuleIDAndTableName = arr.selectedModuleID + ',' + arr.instanceTableName + "," + arr.ralaModuleName
            this.ModuleID = arr.selectedModuleID
            this.instanceID = arr.attrAndVal.split("&")[0].split("=")[1]
            // this.instanceName = arr.attrAndVal.split("&")[1].split("=")[1]
            if (this.instanceName == '') {
                this.CmdbService.getDataByFullUrl(`instance/queryInstance.do?instanceID=${this.instanceID}&moduleID=${this.ModuleID}`).subscribe(info => {
                    console.log("aksjdhflksajhflksahfksahdfks", info)
                    this.instanceName = info.data.resultSet[0]['名称']
                })
            }
            this.ModuleTableName = this.ModuleIDAndTableName.split(",")[1]
            this.firstModuleName = this.ModuleIDAndTableName.split(",")[2].split("(")[0]
            this.fixedColumnIndex[0] = this.relationshipModuleName.length - 1
            this.selectedModuleName = this.ralationModuleInfo[this.ralationModuleInfo.length - 1].ralaModuleName
            this.getHistoryModules()
            this.getAttributeList().then(info => {
                let insId = info.filter(val => val.ID == this.instanceID)[0]
                if (insId) {
                    this.instanceName = insId.name2
                    // this.relationshipModuleName = instanceObjectJson
                }
            })
            this.relationshipModuleName = [];

        }
    }

    historyList: Array<any> = []
    getHistoryModules() {
        let url = "ralationship/getModuleRalationshipList.do";
        let param
        for (var i = 0; i < this.relationshipModuleName.length - 1; i++) {
            if (i !== this.relationshipModuleName.length - 2) {
                param = "selectedModuleID=" + this.relationshipModuleName[i].selectedModuleID
                this.CmdbService.postDataByFullUrl(url, param).subscribe(info => {

                    this.historyList.push(info.data)
                })
            }
        }

    }

    initQueryResult(value: any) {

        this.currentModuleInfo = value
        if (this.ralationshipLevel == 1) {

            if (this.instanceID == -1) {
                toastr["warning"]('请选择实例', '消费管理-我的视图')
            } else {
                this.loadingList = false
                this.selectModuleRelationship(value)
                this.moduleNodeInfo = value
                this.queryModuleID = value['ralationshipModuleID']

            }
        }
    }

    res: any = {}
    moduleCount: any = {}

    ModuleInstanceCount: any = []
    revealRelation(data: Array<any>) {
        this.moduleCount = {}
        if (this.isSelectedMul == 1) {
            this.relationshipModuleName = JSON.parse(JSON.stringify(this.ralationModuleInfo))
        }
        let relaName = this.relationshipModuleName.map(val => val.ralaModuleName) //头键
        let len = relaName.length
        let lastName = relaName[len - 1] //最后一个模型
        var resultEle = {}
        relaName.forEach(val => {
            var aa = data.filter(ele => val == (ele == null ? '' : ele.ModuleName))
            resultEle[val] = aa
        })
        Object.keys(resultEle).forEach(key => {
            this.moduleCount[key] = resultEle[key].length
        })
        let result = []
        function getLoop(ele: any, self: any) {
            self.res[ele.ModuleName] = ele
            relaName.forEach((el: any) => {
                var id = resultEle[el].length == 0 ? self.ModuleID : resultEle[el][0].ModuleID
                if (ele.preModuleID == id) {

                    var valueKey = resultEle[el].filter((e: any) => {
                        return e.ModuleInstanceID == ele.preInstanceID
                    })
                    self.res[el] = valueKey[0]
                    if (valueKey.length !== 0 && valueKey[0].preInstanceID !== null) {
                        getLoop(valueKey[0], self)
                    }
                }
            })
        }
        for (var i = 0, ele = resultEle[lastName]; i < ele.length; i++) {
            this.res = {}
            this.res[lastName] = ele[i]
            getLoop(ele[i], this)
            result.push(this.res)
        }
        return result
    }

    getData(url: string, param?: any) {
        return new Promise((resolve, reject) => {
            let option = {
                url: config.webServer + url,
                xhrFields: { withCredentials: true },
                dataType: "json"
            }
            if (param) {
                option['data'] = param;
                option['type'] = "post";
            } else {
                option['type'] = "get"
            }
            option['success'] = function(info: any) {
                resolve(info)
            }
            $.ajax(option)
        })
    }

    getModuleData() {
        return this.getData("module/getModuleLsit.do")
    }

    relationTreeModule: Array<any> = []
    saveRelationTreeModule: Array<any> = []
    relationTreeModuleUp: Array<any> = []
    saveRelationTreeModuleUp: Array<any> = []

    async getModuleList() {
        let info = await this.getModuleData()
        this.moduleList = info['data']
    }

    selectModule() {
        this.ModuleID = this.ModuleIDAndTableName.split(",")[0]
        this.ModuleTableName = this.ModuleIDAndTableName.split(",")[1]
        this.firstModuleName = this.ModuleIDAndTableName.split(",")[2].split("(")[0]

        this.instanceName = ''
        this.selected = -1
        this.isOpenList.up = false;
        this.isOpenList.down = false;
        this.InstanceAttribute = []
        this.relationInstanceList = []
        this.detailRelationListArray = []
        this.relationshipModuleName = []
        // this.ralationModuleInfo = []
        this.fixedColumnIndex = []
        this.count = 1;
        this.ralationModuleInfo.splice(this.count)
        this.getAttributeList()
    }

    async getRelationList() {
        let url = 'instance/getRelationshipedInstance.do'
        let param = {
            moduleID: this.ModuleID,
            instanceID: this.instanceID
        }
        let getRelationshipData = await this.getData(url, param);
        if (getRelationshipData['code'] === '000000') {
            this.relationshipModuleList = getRelationshipData['data']
            console.log(getRelationshipData)
        }
    }

    //功能方法


    selected: number | string = -1

    instanceInfo: any = []

    InstanceAttribute: Array<any> = []

    watch() {

    }


    //获取选中的模型的属性
    async selectModuleRelationship(info: any) {
        let param = 'moduleID=' + info.ralationshipModuleID
        let url = "warehouse/getWarehouseInstanceAttributes.do?" + param
        let selectedAttrData = await this.getData(url)
        this.InstanceAttribute = selectedAttrData['data']
    }

    focusInput() {
        if (this.ralationshipLevel == 1) {
            this.isShowDownList = true
        }

    }

    blurInput() {
        setTimeout(() => {
            this.isShowDownList = false;
        }, 300);
    }

    hideInputList() {
        this.isShowDownList = false
        this.instanceID = -1
        if(this.ralationshipLevels == 0) {
            this.fuzzySearch() 
        }
        if (this.currentModuleInfo) {
            this.moduleNode(this.currentModuleInfo)
        }
    }

    instanceName: string = ""

    ralationshipLevels: number = 1

    getRelationInstance(item: any) {

        this.instanceName = item['名称']
        this.instanceID = item.ModuleInstanceID
        
        this.ralationModuleInfo[0] = {
            selectedModuleID: this.ModuleID,
            ralationShipID: null,
            attrAndVal: `ID=${this.instanceID}`,
            instanceTableName: this.ModuleTableName,
            ralaModuleName: this.firstModuleName
        }
        this.getRelationList()
    }

    relationInstanceList: Array<any> = []

    selectIns() {
        this.isShowDownList = true;
        let param = 'moduleID=' + this.ModuleID + "&pageSize=30&pageNum=1&maintain=-1&advancedSearch={'名称':'" + this.instanceName + "'}"
        this.getData("warehouse/getWarehouseInstance.do", param).then(info => {
            if (info['code'] == '000000') {
                this.relationInstanceList = info['data']['resultSet']
            }
            console.log(this.relationInstanceList)
        })

    }

    getNodePath(node: Array<any>, key?: number | string, value?: string | number) {
        // this.temppath = []
        this.temppath.push({
            selectedModuleID: Number(node['ralationshipModuleID']),
            ralationShipID: node['ralationshipID'],
            ralationshipID: node['ralationshipID'],
            ralaModuleName: node['relaModuleName']
        });
        //找到符合条件的节点，通过throw终止掉递归
        if (node[key] === value) {
            throw ("GOT IT!");
        }
        if (node['relationModuleList'] && node['relationModuleList'].length > 0) {
            for (var i = 0; i < node['relationModuleList'].length; i++) {
                this.getNodePath(node['relationModuleList'][i], key, value);
            }
            //当前节点的子节点遍历完依旧没找到，则删除路径中的该节点
            this.temppath.pop();
        }
        else {
            //找到叶子节点时，删除路径当中的该叶子节点
            this.temppath.pop();
        }
    }

    temppath: Array<any> = [];
    getAllNodeInfo(value: string | number, key: number | string, arr: Array<any>) {
        this.temppath = []
        try {
            for (let i = 0; i < arr.length; i++) {
                this.getNodePath(arr[i], key, value);
            }
        } catch (e) {
            return this.temppath;
        }
    }

    resultSearch: Array<any> = []

    keyword: string = ''
    //输入框搜索实例
    searchKeyword(key: string) {
        this.resultSearch = this.detailRelationListArray.filter((val: any) => {
            return val.indexOf(key)
        })
    }

    row: number = -11
    //获取详情的实例
    getDetaillInstanceInfo(info: any) {
        let target = {}
        Object.keys(info).forEach(key => {
            if (info[key].ModuleID == this.queryModuleID) {
                target[key] = info[key]
            }
        })
    }

    queryModuleResult: Array<any> = []
    currentModuleInfo: any


    firstModuleNameInstance: Array<any> = []
    instanceAttributeList: Array<any> = [];
    async getInstance(param: any) {
        const result = await this.getData('instance/queryPartInstance.do', param)
        // this.loadinglList = true
        this.instanceAttributeList = result['data']['resultSet']
        // console.log(this.instanceAttributeList)
        return this.instanceAttributeList
    }

    async getInstanceAttributes(id: number) {
        let insAttrUrl = "warehouse/getWarehouseInstanceAttributes.do?moduleID=" + id
        let info = await this.getData(insAttrUrl)
        if (info['code'] == '000000') {
            this.attributeList = info['data']
            this.attributeID = this.attributeList[0].attributesID
            console.log("这是模型的属性", info)
        }
        return id
    }


    //返回上一层关系
    async goUpperStory(item: any, index: number) {
        console.log(item)
        if (index !== 0) {
            try {
                let insAttrUrl = "warehouse/getWarehouseInstanceAttributes.do?moduleID=" + this.queryModuleID
                let info = await this.getData(insAttrUrl)
                if (info['code'] == '000000') {
                    this.attributeList = info['data']
                    this.attributeID = this.attributeList[0].attributesID
                    console.log("这是模型的属性", info)
                }
                this.getUpperModuleList(this.saveRelationTreeModule, item)
                console.log(this.upperModuleList)
                this.relationTreeModule = this.upperModuleList
            } catch (e) {
                toastr['error'](e, '提示:')
            }
        }
    }


    upperModuleList: any = []


    getUpperModuleList(data: any, item: any) {
        if (!(data || data.length)) {
            throw '选择关系有误'
        }
        for (var i = 0; i < data.length; i++) {
            if (data[i].ralationshipID == item.ralationshipID) {
                this.upperModuleList = data
            } else {
                this.getUpperModuleList(data[i].relationModuleList, item)
            }
        }
    }

    // TODO: 下面待封装成组件

    newModInsFlag: number = 1

    //所有关系分组
    allRelaGroup: Array<any> = []

    //属性分组
    attrGroup: Array<any> = []

    //CI属性名称和值
    insAttrData: Array<any> = []

    //CI关系
    InsRela: Array<any> = []

    attrData: Array<any> = []

    getInstanceDetailInfo(info: any, name: any) {
        console.log(info, name)
        $(".slidebar-wrapper").show(0, function() {
            $(".sideslider").css({ "transform": "translateX(0)" })
        })
        this.showDetail(info[name].ModuleID, info[name].ModuleInstanceID)
        this.getAllRelaGroup(info[name].ModuleID)
        this.getAttrData([info[name].ModuleID])
        this.getAttrGroup()
        this.getInsRela(info[name].ModuleID, info[name].ModuleInstanceID)
    }

    getInstanceDetailInfoQuery(item: any) {
        // this.row = index
        $(".slidebar-wrapper").show(0, function() {
            $(".sideslider").css({ "transform": "translateX(0)" })
        })
        this.showDetail(item.moduleID, item.ID)
        this.getAllRelaGroup(item.moduleID)
        this.getAttrData(item.moduleID)
        this.getAttrGroup()
        this.getInsRela(item.moduleID, item.ID)
    }

    hideMask(e: any) {
        console.log(e.target.className)
        if (e.target.className == 'slidebar-wrapper') {
            $(".sideslider").css({ "transform": "translateX(800px)" })
            $(".slidebar-wrapper").hide(200)
        }

    }

    async showDetail(moduleID: any, ModuleInstanceID: any) {
        this.getAllRelaGroup(moduleID)
        let url = 'instance/queryInstance.do?moduleID=' + moduleID + '&pageSize=99999&pageNum=1&instanceID=' + ModuleInstanceID;
        let instanceInfo = await this.getData(url)
        if (instanceInfo['code'] == '000000') {
            this.insAttrData = instanceInfo['data'].resultSet[0];
        }
    }

    getAllRelaGroup(moduleID?: string) {
        let url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data.data
            }
        })
    }

    //获取模型属性分组
    getAttrGroup() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
            } else {
                toastr["error"](data['message'], '提示：');
            }
        })
    }

    //获取当前模型全部CI关系
    getInsRela(moduleID: string, insID: string) {
        let url = 'instance/getRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + insID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                let insRela = data.data
                for (let inss of data.data) {
                    if (inss.instance.length > 0) {
                        let arr = []
                        for (let i = 0; i < inss.instance.length; i++) {
                            if (inss.instance[i].private_selected) {
                                arr.push(inss.instance[i])
                            }
                        }
                        inss.instance = arr
                    }
                }
                for (let ins of insRela) {
                    //获取该CI的所有模型属性名
                    let url2 = 'moduleAttributes/getAttributesList.do?moduleID=' + ins.ralationshipModuleID
                    this.CmdbService.getDataByFullUrl(url2).subscribe(datas => {
                        if (datas.code == '000000') {
                            ins.thData = []
                            for (let attrName of datas.data) {
                                ins.thData.push({
                                    name: attrName.attributesName,
                                    value: attrName.attributesName
                                })
                            }
                            this.InsRela = insRela
                            // arr[ind]['InsRela'] = this.InsRela
                            // this.saveAllResult = arr
                            // return this.InsRela
                        }
                    })
                }
            }
        })
    }

    //获取模型下数据
    getAttrData(moduleID: any) {
        // let arr = this.saveAllResult
        // let ind = this.ind
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data.data
                // arr[ind]['attrData'] = this.attrData
                // this.saveAllResult = arr
                console.log("属性的列表", data.data)
            }
        });
    }

    getStyle(name: string) {
        if (name === '名称' || name === '机柜编号') {
            return {
                'max-width': 'fit-content'
            }
        } else {
            return {
                'max-width': '110px'
            }
        }
    }


    //改进部分
    //这里是精确的查找
    async getAttributeList() {
        try {
            var len = this.ralationModuleInfo.length
            var moduleId = len >= 2 ? this.ralationModuleInfo[len - 2].selectedModuleID : this.ModuleID
            var allrelation = await this.getData("ralationship/getModuleRalationshipList.do",
                { selectedModuleID: moduleId })
            if (allrelation['code'] == '000000') {
                this.saveRelationTreeModule = allrelation['data']  //ralationshipLevel上下层关系： 1、下层关系； 0、上层关系
                this.relationTreeModule = allrelation['data'] // add+
                if (this.ralationModuleInfo.length > 0) {
                    this.currentModuleInfo = allrelation['data'].filter((val: any) => {
                        return val.ralationshipModuleID == this.ralationModuleInfo[this.ralationModuleInfo.length - 1].selectedModuleID
                    })[0]
                }
            }
            let param = 'moduleID=' + this.ModuleID + "&pageSize=30&pageNum=1&maintain=-1&advancedSearch={'名称':''}"
            let instanceData = await this.getData("warehouse/getWarehouseInstance.do", param)
            if (instanceData['code'] == '000000') {
                this.instanceList = instanceData['data']
                this.relationInstanceList = this.instanceList['resultSet']
                if (this.instanceID == -1) {
                    this.instanceID = this.relationInstanceList[0].ModuleInstanceID
                    this.instanceName = this.relationInstanceList[0]['名称']

                } else {
                    let insId = this.relationInstanceList.filter(val => val.ModuleInstanceID == this.instanceID)[0]
                    if (insId) {
                        this.instanceName = insId['名称']
                        this.instanceID = insId.ModuleInstanceID
                    }
                }
                this.ralationModuleInfo[0] = {
                    selectedModuleID: Number(this.ModuleID),
                    ralationShipID: null,
                    attrAndVal: "ID=" + this.instanceID,
                    instanceTableName: this.ModuleTableName,
                    ralaModuleName: this.firstModuleName
                }
                return this.relationInstanceList
            }

        } catch (e) {
            console.log(e)
        }

    }



    detailRelationTable: Array<any> = []

    // //保存关系路径的模型信息
    ralationModuleInfo: Array<any> = []
    mulModuleName: any = {}
    moduleNode(value: any) {
        if (this.isSelectedMul == 0) {
            this.mulModuleName = value
        } else {
            this.mulModuleName = {}
        }
        this.isInit = false
        let isExit = this.ralationModuleInfo.filter((val, index) => {
            return val.selectedModuleID == value.ralationshipModuleID && index !== this.count
        })

        if (isExit.length > 0) {
            toastr["warning"]("选择的关系已存在，请重新选择！", "提示：")
            return
        }
        this.ralationModuleInfo[this.count] = {
            selectedModuleID: value.ralationshipModuleID,
            ralationShipID: value.ralationshipID,
            ralaModuleName: value.ralationshipModule
        }
        
        this.currentModuleInfo = value
        if (this.ralationshipLevel == 1) {

            // if (this.instanceID !== -1) {
            //     toastr["warning"]('请选择实例', '消费管理-我的视图')
            // } else {
                this.loadingList = false
                if (this.isSelectedMul == 1) {
                    this.selectModuleRelationship(value)
                }
                this.moduleNodeInfo = value
                this.queryModuleID = value['ralationshipModuleID']
                console.log("ralationModuleInfo", this.ralationModuleInfo)
   
                this.getFirstModuleInfo().then(res => {
                    console.log("res", res)
                    if (res && res.length !== 0) {
                        if (this.isSelectedMul == 1) {
                            let ModuleName = value.ralationshipModule
                            let resuletModule = res.map(v => v[ModuleName])
                            let { ralationshipID } = value
                            let instanceIDs: Array<number> = []
                            this.fixedColumnIndex[0] = this.relationshipModuleName.length - 1 // add
                            resuletModule.forEach(val => {
                                instanceIDs.push(val.preInstanceID)
                            })
                            instanceIDs = Array.from(new Set(instanceIDs))
                            let params = {
                                selectedModuleInstanceIDs: instanceIDs.join(","),
                                selectedModuleID: resuletModule[0].preModuleID,
                                relationModuleID: resuletModule[0].ModuleID,
                                ralationshipID: ralationshipID,
                            }
                            return params
                        } else {
                            return 1
                        }

                    } else {
                        return 2
                    }

                }).then(param => {
                    if (typeof param == 'object') {
                        this.getInstance(param).then(info => {
                            //info实例的属性值
                            var selectModule = this.relationshipModuleName[this.relationshipModuleName.length - 1].ralaModuleName
                        //    console.log("te", this.detailRelationListArray[0][this.relationshipModuleName[0].ralaModuleName])
                            console.log("前", this.detailRelationListArray)
                            this.detailRelationListArray.forEach((val, i) => {
                                Object.assign(val, this.instanceAttributeList[i])
                            })
                            console.log("后", this.detailRelationListArray)
                            
                            
                        })
                    } else if (param == 2) {
                        toastr['info']("此模型下没有关联的实例", "提示：")
                    } else {
                        this.detailRelationListArray.forEach((val, i) => {
                            Object.assign(val, this.instanceAttributeList[i])
                            var queryName = this.ralationModuleInfo[this.ralationModuleInfo.length - 2].ralaModuleName
                            val[this.mulModuleName.ralationshipModule] = []
                            this.detailRelationList.filter(ele => {
                                return ele.ModuleName == this.mulModuleName.ralationshipModule
                            }).forEach(el => {
                                if (val[queryName].ModuleInstanceID == el.preInstanceID) {

                                    val[this.mulModuleName.ralationshipModule].push(el.InstanceName)
                                }
                            })
                        })
                        console.log(this.instanceAttributeList, this.detailRelationListArray)
                        console.log("this.detailRelationList", this.mulModuleName, this.detailRelationList)

                    }
                    this.detailRelationTable = this.detailRelationListArray;
                    this.loadingList = true
                    this.viewWidth = (this.elementView && this.elementView.nativeElement.offsetWidth > 100) ? this.elementView.nativeElement.offsetWidth : 100
                })
            // }
        } else {
            // this.fuzzySearch(value)
        }
    }

    instanceIDS: Array<any> = []
    //模糊查询方法： 传一个参数，改参数为需要查询的模型数据
    fuzzySearch( ) {
        let url = 'warehouse/getWarehouseInstance.do?moduleID=' + this.ModuleID + '&pageSize=6&pageNum=' + this.currentPage + '&maintain=-1';
        let instanceParam = 'advancedSearch=' + '{"名称": "' + this.instanceName + '"}'
        this.CmdbService.postDataByFullUrl(url, instanceParam).subscribe(data => {
            console.log(data)
            this.endPage = this.pageLength = data.data ? data.data.pageCount : 1
            this.currentPage = data.data.pageNum
            let instanceIDs = this.firstModuleNameInstance = data.data.resultSet
            this.queryModuleResult.push({ moduleName: this.firstModuleName, count: data.data.resultCount })
            this.instanceIDS = instanceIDs.map((val: any) => {
                return val.ModuleInstanceID
            })
           this.ralationModuleInfo[0] = {
                selectedModuleID: this.ModuleID,
                ralationShipID: null,
                attrAndVal: `ID=${this.instanceIDS.join(",")}`,
                instanceTableName: this.ModuleTableName,
                ralaModuleName: this.firstModuleName
            }
            console.log("this.lsadjflkdsaj", this.ralationModuleInfo)

        }) 
    }

    // fuzzySearch(value: any) {
    //     this.queryModuleResult = []
    //     this.loadingList = false
    //     let url = 'warehouse/getWarehouseInstance.do?moduleID=' + this.ModuleID + '&pageSize=6&pageNum=' + this.currentPage + '&maintain=-1';
    //     let instanceParam = 'advancedSearch=' + '{"名称": "' + this.instanceName + '"}'
    //     this.CmdbService.postDataByFullUrl(url, instanceParam).subscribe(data => {
    //         console.log(data)
    //         this.endPage = this.pageLength = data.data ? data.data.pageCount : 1
    //         this.currentPage = data.data.pageNum
    //         let instanceIDs = this.firstModuleNameInstance = data.data.resultSet
    //         this.queryModuleResult.push({ moduleName: this.firstModuleName, count: data.data.resultCount })
    //         instanceIDs = instanceIDs.map((val: any) => {
    //             return val.ModuleInstanceID
    //         })
    //         var param = {
    //             selectedModuleInstanceIDs: instanceIDs.join(","),
    //             selectedModuleID: this.ModuleID,
    //             relationModuleID: value.ralationshipModuleID,
    //             ralationshipID: value.ralationshipID,
    //         }
    //         this.queryModuleID = value['ralationshipModuleID']
    //         this.getInstance(param).then(info => {
    //             this.queryModuleResult.push({ moduleName: value.ralationshipModule, count: info.length })
    //             this.loadingList = true
    //         })
    //     })
    //     this.selectModuleRelationship(value)
    // }
    selectQueryWay() {
        this.isInit = false;
        if (this.currentModuleInfo && this.currentModuleInfo.ralationshipModuleID) {

            if (this.ralationshipLevels == 0) {
                this.hideInputList()
            } else {
                this.moduleNode(this.currentModuleInfo)
            }
        } else {
            toastr['warning']("请选择查询的模型", "提示：")
        }


    }

    count: number = 1 //记录查询的层数是多少
    //进入下一层关系前，先保存本层的选中模型
    nextModuleInfo(value: any) {
        //获取子组件历史记录
        //从子组件会传过来两种数据，数组和对象，当为对象时获取模型的参数信息，为数组时获取得是历史数据
        if (Object.prototype.toString.call(value) == '[object Object]') {
            this.ralationModuleInfo[this.count++] = {
                selectedModuleID: value.ralationshipModuleID,
                ralationShipID: value.ralationshipID,
                ralaModuleName: value.ralationshipModule
            }
            var level = value.direction == 1 ? 1 : 0;
            this.getnextModule(value.ralationshipModuleID, level)
        } else {
            this.ralationModuleInfo.splice(this.count--, 1)
            this.relationTreeModule = value
            this.selectedModuleName = this.ralationModuleInfo[this.ralationModuleInfo.length - 1].ralaModuleName
        }

    }

    async getFirstModuleInfo() {
        try {
            if (this.isSelectedMul == 1) {
                this.relationshipModuleName = JSON.parse(JSON.stringify(this.ralationModuleInfo))
            }
            let url = "consumeGraph/modifyConsumeGraph.do?ID=" + this.instanceID
            let valueJson = this.isSelectedMul == 1 ? JSON.stringify([this.relationshipModuleName]) : JSON.stringify([this.relationshipModuleName, this.ralationModuleInfo])
            let arg = {
                consumeGraphID: this.consumeGraphID,
                consumeGraphType: this.consumeGraphType,
                instanceObjectJson: valueJson,
            }
            console.log("arg", arg)
            let getInstanceRelationshipData = await this.getData(url, arg)
            if (getInstanceRelationshipData["code"] === '000000') {
                // console.log('getInstanceRelationshipData', getInstanceRelationshipData)
                let consumeParam = 'consumeGraphID=' + this.consumeGraphID + '&consumeGraphType=' + this.consumeGraphType
                let consumeUrl = "consumeGraph/getConsumeGraphInfo.do?" + consumeParam
                let getConsumeData = await this.getData(consumeUrl)
                console.log('getConsumeData', getConsumeData)
                if (getConsumeData['code'] == '000000') {
                    this.detailRelationList = JSON.parse(getConsumeData['data']['consumeGraph']['topologyJson'])
                    // console.log('它的长度', this.detailRelationList.length)
                    let result = this.revealRelation(this.detailRelationList)
                    this.resultSearch = this.detailRelationListArray = result
                    return result
                }
            }
        } catch (e) {
            console.log(e)
        }
    }

    async getnextModule(moduleID: number, level?: number) {
        let param = { selectedModuleID: moduleID }
        var allrelation = await this.getData("ralationship/getModuleRalationshipList.do", param)
        if (allrelation['code'] == '000000') {
            // console.table(allrelation['data'])
            if (allrelation['data'].length == 0) {
                // this.count--
                this.ralationModuleInfo.splice(this.count--)
                toastr["warning"]("下层无关系可查询", "提示")
            } else {
                this.saveRelationTreeModule = allrelation['data']  //ralationshipLevel上下层关系： 1、下层关系； 0、上层关系
                this.relationTreeModule = allrelation['data'] //add+ 
            }

        }
    }

    fuzzyQueryModule() {
        this.instanceName = ''
        this.instanceID = -1
        this.instanceAttributeList = []
        this.InstanceAttribute = []
        this.getnextModule(this.ModuleID)
    }

    isDisplayEdite: boolean = true;
    editeRalation() {
        this.isDisplayEdite = !this.isDisplayEdite
    }

    getDirStyle() {
        if (this.isDisplayEdite) {
            return {
                "border-radius": "18px 0 0 18px!important",
                "left": "-15px"
            }
        } else {
            return {
                "border-radius": " 0 18px 18px 0 !important",
                "left": "-15px"
            }
        }
    }

    deepClone(obj: any): Array<any> {
        let objClone: Array<any> = [];
        if (obj && typeof obj === "object") {
            for (let key in obj) {
                if (obj.hasOwnProperty(key)) {
                    //判断ojb子元素是否为对象，如果是，递归复制
                    if (obj[key] && typeof obj[key] === "object") {
                        objClone[key] = this.deepClone(obj[key]);
                    } else {
                        //如果不是，简单复制
                        objClone[key] = obj[key];
                    }
                }
            }
        }
        return objClone;
    }

    chooseRow(index: number) {
        this.row = index
    }

    dragoverRow(ind: number) {
        event.preventDefault()
    }

    //拖动
    curRowID: number;
    dragRela(ind: number) {  //起
        this.curRowID = ind
    }
    dropRela(ind: number) {  //落
        console.log('drop' + ind)
        //落下时先移除原本行
        let curRow = this.InstanceAttribute.splice(this.curRowID, 1)
        // //再把原本行插入新的位置
        this.InstanceAttribute.splice(ind, 0, curRow[0])
    }


    fixedColumnIndex: Array<number> = []

    //固定的列数
    fixedColumnCount: number = 2
    fixedColumn(index: number) {
        let ind = this.fixedColumnIndex.indexOf(index)
        if (ind > -1) {
            this.fixedColumnIndex.splice(ind, 1)
        } else {
            if (this.fixedColumnIndex.length < this.fixedColumnCount) {
                this.fixedColumnIndex.push(index)
            } else {
                this.fixedColumnIndex.splice(this.fixedColumnCount - 1, 1, index)
            }
        }

        console.log(this.fixedColumnIndex)
    }

    //分享发布
    ConsumeIssue() {
        swal({
            title: "确认发布",
            text: "选择是否发布至消费广场",
            type: "warning",
            showCancelButton: true,
            confirmButtonColor: "#DD6B55",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: true,
            closeOnCancel: true
        }, (isConfirm: any) => {
            if (isConfirm) {
                console.log("kkkk"+this.consumeGraphID)
                let url = "consumeGraph/modifyConsumeGraph.do"
                let param = "isIssued=1&consumeGraphID=" + this.consumeGraphID
                console.log("llllll"+param)
                this.CmdbService.postDataByFullUrl(url, param).subscribe(info => {
                    toastr['success']("已成功发布至消费广场")
                })

            }

        });
    }

    consumeList: Array<any> = []

    @ViewChild("shareBox") shareElement: ElementRef
    shareToMaintain(flag: number) {
        if (flag == 0) {
            this.shareElement.nativeElement.style.display = "block"
        } else if (flag == 1) {
            var paramID = $("#consume").select2("val");
            let url = "consumeGraph/modifyConsumeGraph.do"
            let param = `consumeGraphID=${this.consumeGraphID}&groupID=${paramID.join(",")}`
            this.CmdbService.postDataByFullUrl(url, param).subscribe(info => {
                if (info.code == '000000') {
                    swal("分享成功", "请继续操作！", "success")
                } else {
                    swal("分享失败", "请继续操作！", "error")
                }
                this.isShare = false;
            })
        } else {
            this.shareElement.nativeElement.style.display = "none"
        }
    }

    sortCol: boolean = false
    sort(name: string, f?: number) {
        this.sortCol = !this.sortCol
        if (!f) {
            this.detailRelationListArray.sort((a, b): any => {
                if (this.sortCol) {
                    return a[name].localeCompare(b[name])
                } else {
                    return b[name].localeCompare(a[name])
                }

            })
        } else {
            this.detailRelationListArray.sort((a, b): any => {
                if (this.sortCol) {
                    return a[name]['InstanceName'].localeCompare(b[name]['InstanceName'])
                } else {
                    return b[name]['InstanceName'].localeCompare(a[name]['InstanceName'])
                }

            })
        }
    }

    @Output()
    gobackConumeList: EventEmitter<any> = new EventEmitter<any>()

    cancelSaveTopology() {
        this.gobackConumeList.emit(true)
    }

    isSelectedMul: number = 1 // 1.为单选；0.为多选
    selectedMul(e: any) {
        console.log(e)
        this.isSelectedMul = e
    }

    sortShow: string = ''
    enter(n: string) {
        this.sortShow = n
    }

    add: boolean = false  //treu为展开， false为折叠
    section: any = {}
    folder(str: string, i: number) {
        if (str == 'all') {
            let flag = true;
            this.add = !this.add
            flag = this.add
            this.detailRelationListArray.forEach((val, ind) => {
                this.section[ind] = flag
            })
        } else {
            this.section[i] = !this.section[i]
            let tag = true
            for(var key in this.section) {
                tag = false
                if(this.section[key]) {
                    tag = true
                }
            }
            if(tag) {
                this.add = true
            }
        }

    }

    // 导出表格文档事件
    // 加载第三方包将json转换成excel
    
    exportExcel(): void {
        swal({
            title: "确认导出",
            text: "选择是否导出文件",
            type: "warning",
            showCancelButton: true,
            confirmButtonColor: "#DD6B55",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: true,
            closeOnCancel: true
        }, (isConfirm: any) => {
            if (isConfirm) {
                let excelTable : Array<any> = [];

                for(let i = 0; i < this.detailRelationTable.length; i++){
                    let excelRow: object={};
                    //module name message
                    for(let k = 0; k < this.relationshipModuleName.length; k++){
                         excelRow[this.relationshipModuleName[k].ralaModuleName] = this.detailRelationTable[i][this.relationshipModuleName[k].ralaModuleName].InstanceName;
                    }
                    // relation option message
                    if(this.detailRelationTable[i][this.mulModuleName.ralationshipModule] && this.detailRelationTable[i][this.mulModuleName.ralationshipModule]!= ''){
                        let relation: Array<string> = this.detailRelationTable[i][this.mulModuleName.ralationshipModule];
                        excelRow[this.mulModuleName.ralationshipModule] = '';
                        for(let index = 0; index < relation.length; index ++ ){
                            if(index == 0){
                                excelRow[this.mulModuleName.ralationshipModule] += relation[index];
                            }else{
                                excelRow[this.mulModuleName.ralationshipModule] += ',' + relation[index];
                            }
                            
                         
                        }
                    }
                    //instance message
                    for(let j = 0; j < this.InstanceAttribute.length; j++){
                        let name = this.InstanceAttribute[j]['attributesName'];
                        excelRow[name] = this.detailRelationTable[i][name];     
                    }
                    excelTable.push(excelRow);
                }
                //console.log('array',this.detailRelationListArray);
                this.jsonToSheet(excelTable, 'excel.xls');
                excelTable=[];  
            }   
        });
    }

    //json转excel方法
    jsonToSheet(json: any[], filename: string): void {
        //gengerate worksheet
        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
        //generate workbook and worhsheet
        const workbook: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        //save file
        XLSX.writeFile(workbook, filename);
    }

    saveInstance() {
        $('#addTopoModal').modal('show');
    }
    //新增一条拓扑图信息
}