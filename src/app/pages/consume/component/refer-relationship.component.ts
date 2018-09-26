import { Component, OnInit, OnChanges, Output, Input, EventEmitter, OnDestroy, SimpleChanges } from '@angular/core'
import { CmdbService } from '../../../core/service/cmdb-service.service'
import { Observable } from 'rxjs/Observable';
import { relationTree } from './relation-tree.component'
import { Serializer } from '@angular/compiler';
import { forEach } from '@angular/router/src/utils/collection';
import { jsonParse } from '../../maintain/cmdb-JSONparse.pipe';

import { debounce } from 'lodash'

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var swal: any;

@Component({
    selector: "refer-relationship",
    templateUrl: "../view/refer-relationship.component.html",
    styleUrls: ['./style.css'],


})

export class referRelationshipComponent implements OnInit, OnChanges, OnDestroy {

    @Input()
    pageHeight: number

    @Input()
    consumeGraphType: number

    // 获取模型列表
    moduleList: Array<any> = []

    loadingList: boolean = true;

    //获取属性列表
    attributeList: Array<any> = []

    // 选中模型的ID
    ModuleID: any = -1;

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

    moduleNodeInfo: Object

    firstModuleInstance: any = { Attr: '', name: '' }

    relationshipModuleName: Array<any> = []

    firstModuleName: string = ''

    detailRelationList: Array<any> = []

    detailRelationListArray: Array<any> = []

    ralationshipLevel: number = 1

    queryModuleID: number = -999
    constructor(private CmdbService: CmdbService) {

    }

    @Input()
    consumeGraphID: number | string

    @Input()
    topoGraphSelected: any

    //   instanceName: string
    ngOnInit() {
        this.getModuleList()

    }

    ngOnDestroy() {
        //   this.CmdbService.moduleNodeInfo.unsubscribe()
        console.log("组件销毁了没")
    }

    ngOnChanges() {
        // this.initQueryRelationship()

    }
    // 获取模型接口 ralationship/getModuleRalationshipList.do?selectedModuleID=83
    // 获取实例的接口 instance/queryInstance.do?moduleID=118&pageSize=160&pageNum=1
    // 获取关系模型接口 instance/getRelationshipedInstance.do?moduleID=101&instanceID=6
    // 获取查询关系实例接口 consumeGraph/getCurInstanceRelation.do


    initQueryRelationship() {
        let { instanceObjectJson, topologyJson } = this.topoGraphSelected
        instanceObjectJson = JSON.parse(instanceObjectJson)
        this.relationshipModuleName = instanceObjectJson
        if (topologyJson !== '') {
            topologyJson = JSON.parse(topologyJson)
            this.resultSearch = this.detailRelationListArray = this.revealRelation(topologyJson)
            let arr = instanceObjectJson.filter((val: any) => val.ralationShipID == null)[0]
            this.ModuleIDAndTableName = arr.selectedModuleID + ',' + arr.instanceTableName + "," + arr.ralaModuleName
            this.ModuleID = arr.selectedModuleID
            this.instanceID = arr.attrAndVal.split("=")[1]
            let instanceID = arr.attrAndVal.split("=")[1]
            this.moduleNode(instanceObjectJson[instanceObjectJson.length - 1])
            this.getAttributeList().then(info => {
                let insId = info.filter(val => val.ID == instanceID)[0]
                if (insId) {
                    this.instanceName = insId.name2
                }
            })
        }
    }

    async getFirstModuleInfo() {
        try {

            var rootMudule = {}
            rootMudule['selectedModuleID'] = Number(this.ModuleID);
            rootMudule['ralationShipID'] = null
            rootMudule['attrAndVal'] = "ID=" + this.instanceID
            rootMudule['instanceTableName'] = this.ModuleTableName
            rootMudule['ralaModuleName'] = this.firstModuleName
            this.relationshipModuleName.unshift(rootMudule)
            let url = "consumeGraph/modifyConsumeGraph.do?ID=" + this.instanceID
            let arg = {
                consumeGraphID: this.consumeGraphID,
                consumeGraphType: this.consumeGraphType,
                instanceObjectJson: JSON.stringify(this.relationshipModuleName),
            }
            let getInstanceRelationshipData = await this.getData(url, arg)
            if (getInstanceRelationshipData["code"] === '000000') {
                // console.log('getInstanceRelationshipData', getInstanceRelationshipData)
                let consumeParam = 'consumeGraphID=' + this.consumeGraphID + '&consumeGraphType=' + this.consumeGraphType
                let consumeUrl = "consumeGraph/getConsumeGraphInfo.do?" + consumeParam
                let getConsumeData = await this.getData(consumeUrl)
                if (getConsumeData['code'] == '000000') {
                    this.detailRelationList = JSON.parse(getConsumeData['data']['consumeGraph']['topologyJson'])
                    console.log('它的长度', this.detailRelationList.length)
                    let result = this.revealRelation(this.detailRelationList)
                    this.resultSearch = this.detailRelationListArray = result
                    return result
                    console.log("这个结果是什么？", result)
                }
            }
        } catch (e) {
            console.log("this.relationshipModuleName", this.relationshipModuleName)
            console.log(e)
        }
    }

    res: any = {}
    moduleCount: any = {}

    ModuleInstanceCount: any = []
    revealRelation(data: Array<any>) {
        var _this = this
        this.moduleCount = {}
        let relaName = this.relationshipModuleName.map(val => val.ralaModuleName) //头键
        var len = relaName.length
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
            option['success'] = function (info: any) {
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
    async getAttributeList() {
        try {
            var allrelation = await this.getData("ralationship/getModuleRalationshipByLevel.do",
                {
                    selectedModuleID: this.ModuleID,
                    ralationshipLevel: 0
                })
            console.log(allrelation)
            if (allrelation['code'] == '000000') {
                this.saveRelationTreeModule = this.relationTreeModule = allrelation['data']
            }

            var allrelationUp = await this.getData("ralationship/getModuleRalationshipByLevel.do",
                {
                    selectedModuleID: this.ModuleID,
                    ralationshipLevel: 1
                })
            if (allrelationUp['code'] == '000000') {
                this.saveRelationTreeModuleUp = this.relationTreeModuleUp = allrelationUp['data']
            }
            console.log("haha", this.relationTreeModuleUp)
            console.log("xiacengguanxi", this.relationTreeModule)
            // let param = {
            //     moduleID: this.ModuleID,
            //     pageSize: 30,
            //     pageNum: 1,
            //     maintain: -1,
            //     advancedSearch: {"名称":""}
            // }
            let param = 'moduleID=' + this.ModuleID + "&pageSize=30&pageNum=1&maintain=-1&advancedSearch={'名称':''}"
            let instanceData = await this.getData("warehouse/getWarehouseInstance.do", param)
            if (instanceData['code'] == '000000') {
                this.instanceList = instanceData['data']
                this.relationInstanceList = this.instanceList['resultSet']
                return this.relationInstanceList
            }

        } catch (e) {
            console.log(e)
        }

    }


    selectQueryWay() {

    }


    async getModuleList() {
        let info = await this.getModuleData()
        this.moduleList = info['data']
    }

    selectModule() {
        this.ModuleID = this.ModuleIDAndTableName.split(",")[0]
        this.ModuleTableName = this.ModuleIDAndTableName.split(",")[1]
        this.firstModuleName = this.ModuleIDAndTableName.split(",")[2].split("(")[0]
        this.getAttributeList()
        this.instanceName = ''
        this.selected = -1
        this.isOpenList.up = false;
        this.isOpenList.down = false;
        this.InstanceAttribute = []
        this.relationInstanceList = []
        this.detailRelationListArray = []
        this.relationshipModuleName = []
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
        if (this.currentModuleInfo) {
            this.moduleNode(this.currentModuleInfo)
        }
    }

    instanceName: string = ""
    getRelationInstance(item: any) {

        this.instanceName = item['名称']
        this.instanceID = item.ModuleInstanceID
        // this.ralationModuleInfo[0] = {
        //     selectedModuleID: this.ModuleID,
        //     ralationShipID: null,
        //     attrAndVal: 'ID=' + this.instanceID,
        //     instanceTableName: this.ModuleTableName
        // }
        this.getRelationList()
    }

    relationInstanceList: Array<any> = []

    //待优化： 函数防抖动，避免触发多次
    selectIns() {
        // let param = {
        //     moduleID: this.ModuleID,
        //     pageSize: 30,
        //     pageNum: 1,
        //     maintain: -1,
        //     advancedSearch: {"名称": this.instanceName}
        // }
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
            selectedModuleID: node['ralationshipModuleID'],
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
    //单击
    moduleNode(value: any) {

        this.currentModuleInfo = value
        if (this.ralationshipLevel == 1) {
            console.log("子组件传过来的值", value)
            //   this.loadingList = false;
            if (this.instanceID == -1) {
                toastr["warning"]('请选择实例', '消费管理-我的视图')
            } else {
                this.loadingList = false
                this.selectModuleRelationship(value)
                this.moduleNodeInfo = value
                this.queryModuleID = value['ralationshipModuleID']
                console.log(value)
                if (value.up == 'up') {
                    this.relationshipModuleName = this.getAllNodeInfo(value['ralationshipID'], 'ralationshipID', this.saveRelationTreeModuleUp)
                } else {
                    this.relationshipModuleName = this.getAllNodeInfo(value['ralationshipID'], 'ralationshipID', this.saveRelationTreeModule)
                }
                this.getFirstModuleInfo().then(res => {
                    if (res.length !== 0) {
                        let ModuleName = value.relaModuleName
                        let resuletModule = res.map(v => v[ModuleName])
                        let { ralationshipID } = value
                        let instanceIDs: Array<number> = []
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
                        return false
                    }

                }).then(param => {
                    if (param) {
                        this.getInstance(param)
                    } else {
                        toastr['info']("此模型下没有关联的实例", "提示：")
                    }
                    this.loadingList = true
                })
            }
        } else {

            // instanceTableName: "MD_44_82_PCFUWUQI"
            // ralationshipID: 150
            // ralationshipLevel: 0
            // ralationshipModuleID: 82
            // relaModuleName: "PC服务器"
            this.loadingList = false;
            this.queryModuleResult = []
            let url = 'warehouse/getWarehouseInstance.do?moduleID=' + this.ModuleID + '&pageSize=6&pageNum=1&maintain=-1';
            let instanceParam = 'advancedSearch=' + '{"名称": "' + this.instanceName + '"}'
            this.CmdbService.postDataByFullUrl(url, instanceParam).subscribe(data => {
                console.log(data)
                let instanceIDs = this.firstModuleNameInstance = data.data.resultSet
                this.queryModuleResult.push({ moduleName: this.firstModuleName, count: instanceIDs.length })
                instanceIDs = instanceIDs.map((val: any) => {
                    return val.ModuleInstanceID
                })
                var param = {
                    selectedModuleInstanceIDs: instanceIDs.join(","),
                    selectedModuleID: this.ModuleID,
                    relationModuleID: value.ralationshipModuleID,
                    ralationshipID: value.ralationshipID,
                }
                this.queryModuleID = value['ralationshipModuleID']
                this.getInstance(param).then(info => {
                    this.queryModuleResult.push({ moduleName: value.relaModuleName, count: info.length })
                    this.loadingList = true
                })
            })
            this.selectModuleRelationship(value)
        }
    }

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

    nextModuleInfo(value: any) {
        if (Object.prototype.toString.call(value) == '[object Object]') {

            if (value.direction == 1) {
                this.relationTreeModuleUp = value.relationModuleList
            } else {
                this.relationTreeModule = value.relationModuleList
            }
        } else {
            if (value.direction == 1) {
                this.relationTreeModuleUp = value
            } else {
                this.relationTreeModule = value
            }

        }
    }

    //返回上一层关系
    async goUpperStory(item: any, index: number) {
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
        $(".slidebar-wrapper").show(0, function () {
            $(".sideslider").css({ "transform": "translateX(0)" })
        })
        this.showDetail(info[name].ModuleID, info[name].ModuleInstanceID)
        this.getAllRelaGroup(info[name].ModuleID)
        this.getAttrData([info[name].ModuleID])
        this.getAttrGroup()
        this.getInsRela(info[name].ModuleID, info[name].ModuleInstanceID)
    }

    getInstanceDetailInfoQuery(item: any) {
        $(".slidebar-wrapper").show(0, function () {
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
    // async getAttributeList() {
    //     try {
    //         var allrelation = await this.getData("ralationship/getModuleRalationshipList.do",
    //             {
    //                 selectedModuleID: this.ModuleID,
    //             })
    //         if (allrelation['code'] == '000000') {
    //             console.table(allrelation['data'])
    //             this.saveRelationTreeModule = allrelation['data']  //ralationshipLevel上下层关系： 1、下层关系； 0、上层关系
    //             this.relationTreeModule = allrelation['data'].filter((val: any) => val.ralationshipLevel == 0) //选中的模型作为上层关系
    //             this.relationTreeModuleUp = allrelation['data'].filter((val: any) => val.ralationshipLevel == 1) //选中的模型作为上层关系
    //         }
    //         let param = 'moduleID=' + this.ModuleID + "&pageSize=30&pageNum=1&maintain=-1&advancedSearch={'名称':''}"
    //         let instanceData = await this.getData("warehouse/getWarehouseInstance.do", param)
    //         if (instanceData['code'] == '000000') {
    //             this.instanceList = instanceData['data']
    //             this.relationInstanceList = this.instanceList['resultSet']
    //             return this.relationInstanceList
    //         }

    //     } catch (e) {
    //         console.log(e)
    //     }

    // }


    // //保存关系路径的模型信息
    // ralationModuleInfo: Array<any> = []
    // moduleNode(value: any) {
    //     this.loadingList = false
    //     this.currentModuleInfo = value
    //     if (this.ralationshipLevel == 1) {
    //         console.log("子组件传过来的值", value)

    //         //点击查询的模型时保存的模型信息
    //         let currentModuleInfo = {
    //             ralationshipID: value.ralationshipID,
    //             selectedModuleID: value.ralationshipModuleID,
    //             ralaModuleName: value.ralationshipModule
    //         }
    //         //   this.loadingList = false;
    //         if (this.instanceID == -1) {
    //             toastr["warning"]('请选择实例', '消费管理-我的视图')
    //         } else {
    //             this.selectModuleRelationship(value)
    //             this.moduleNodeInfo = value
    //             this.queryModuleID = value['ralationshipModuleID']
    //             console.log(value)
    //             if (value.up == 'up') {
    //                 this.relationshipModuleName = this.getAllNodeInfo(value['ralationshipID'], 'ralationshipID', this.saveRelationTreeModuleUp)
    //             } else {
    //                 this.relationshipModuleName = this.getAllNodeInfo(value['ralationshipID'], 'ralationshipID', this.saveRelationTreeModule)
    //             }
    //             this.getFirstModuleInfo().then(res => {
    //                 if (res.length !== 0) {
    //                     let ModuleName = value.relaModuleName
    //                     let resuletModule = res.map(v => v[ModuleName])
    //                     let { ralationshipID } = value
    //                     let instanceIDs: Array<number> = []
    //                     resuletModule.forEach(val => {
    //                         instanceIDs.push(val.preInstanceID)
    //                     })
    //                     instanceIDs = Array.from(new Set(instanceIDs))
    //                     let params = {
    //                         selectedModuleInstanceIDs: instanceIDs.join(","),
    //                         selectedModuleID: resuletModule[0].preModuleID,
    //                         relationModuleID: resuletModule[0].ModuleID,
    //                         ralationshipID: ralationshipID,
    //                     }
    //                     return params
    //                 } else {
    //                     return false
    //                 }

    //             }).then(param => {
    //                 if (param) {
    //                     this.getInstance(param)
    //                 } else {
    //                     toastr['info']("此模型下没有关联的实例", "提示：")
    //                 }
    //                 this.loadingList = true
    //             })
    //         }
    //     }
    // }

    // async getFirstModuleInfo() {
    //     try {

    //         let url = "consumeGraph/modifyConsumeGraph.do?ID=" + this.instanceID
    //         let arg = {
    //             consumeGraphID: this.consumeGraphID,
    //             consumeGraphType: this.consumeGraphType,
    //             instanceObjectJson: JSON.stringify(this.relationshipModuleName),
    //         }
    //         let getInstanceRelationshipData = await this.getData(url, arg)
    //         if (getInstanceRelationshipData["code"] === '000000') {
    //             // console.log('getInstanceRelationshipData', getInstanceRelationshipData)
    //             let consumeParam = 'consumeGraphID=' + this.consumeGraphID + '&consumeGraphType=' + this.consumeGraphType
    //             let consumeUrl = "consumeGraph/getConsumeGraphInfo.do?" + consumeParam
    //             let getConsumeData = await this.getData(consumeUrl)
    //             if (getConsumeData['code'] == '000000') {
    //                 this.detailRelationList = JSON.parse(getConsumeData['data']['consumeGraph']['topologyJson'])
    //                 console.log('它的长度', this.detailRelationList.length)
    //                 let result = this.revealRelation(this.detailRelationList)
    //                 this.resultSearch = this.detailRelationListArray = result
    //                 return result
    //             }
    //         }
    //     } catch (e) {
    //         console.log("this.relationshipModuleName", this.relationshipModuleName)
    //         console.log(e)
    //     }
    // }
}
