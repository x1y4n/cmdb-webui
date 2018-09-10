import { Component, OnInit, OnChanges, Output, Input, EventEmitter, OnDestroy, SimpleChanges } from '@angular/core'
import { CmdbService } from '../../../core/service/cmdb-service.service'
import { Observable } from 'rxjs/Observable';
import { relationTree } from './relation-tree.component'
import { Serializer } from '@angular/compiler';
import { forEach } from '@angular/router/src/utils/collection';
import { jsonParse } from '../../maintain/cmdb-JSONparse.pipe';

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

    constructor(private CmdbService: CmdbService) {
        this.CmdbService.moduleNodeInfo.subscribe((value: any) => {
            this.moduleNodeInfo = value
            console.log(this.relationTreeModule)
            this.relationshipModuleName = this.getAllNodeInfo(value['ralationshipID'], 'ralationshipID', this.relationTreeModule)

            console.log(this.relationshipModuleName)
            this.getFirstModuleInfo()
        })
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
        /*let { instanceObjectJson, topologyJson } = this.topoGraphSelected
        instanceObjectJson = JSON.parse(instanceObjectJson)
        this.relationshipModuleName = instanceObjectJson
        if (topologyJson !== '') {
            topologyJson = JSON.parse(topologyJson)
            this.resultSearch = this.detailRelationListArray = this.revealRelation(topologyJson)
            let arr = instanceObjectJson.filter((val: any) => val.ralationShipID == null)[0]
            this.ModuleIDAndTableName = arr.selectedModuleID + ',' + arr.instanceTableName + "," + arr.ralaModuleName
            this.ModuleID = arr.selectedModuleID
            let instanceID = arr.attrAndVal.split("=")[1]
            this.getAttributeList().then(info => {
                let insId = info.filter(val => val.ID == instanceID)[0]
                if (insId) {
                    this.instanceName = insId.name2
                }
            })
        }*/

    }
    // 获取模型接口 ralationship/getModuleRalationshipList.do?selectedModuleID=83
    // 获取实例的接口 instance/queryInstance.do?moduleID=118&pageSize=160&pageNum=1
    // 获取关系模型接口 instance/getRelationshipedInstance.do?moduleID=101&instanceID=6     
    // 获取查询关系实例接口 consumeGraph/getCurInstanceRelation.do

   
    async getFirstModuleInfo() {
        try {
            var rootMudule = {}
            rootMudule['selectedModuleID'] = Number(this.ModuleID);
            rootMudule['ralationShipID'] = null
            rootMudule['attrAndVal'] = "ID=" + this.instanceID
            rootMudule['instanceTableName'] = this.ModuleTableName
            rootMudule['ralaModuleName'] = this.firstModuleName
            this.relationshipModuleName.unshift(rootMudule)
            let url = "consumeGraph/modifyConsumeGraph.do?Name=" + "ID=" + this.instanceID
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
                    console.log("这个结果是什么？", result)
                    console.log("this.relationshipModuleName", this.relationshipModuleName)
                }
            }
        } catch (e) {
            console.log(e)
        }
    }

    res: any = {}

    ModuleInstanceCount: any = []
    revealRelation(data: Array<any>) {
        var _this = this
        let relaName = this.relationshipModuleName.map(val => val.ralaModuleName) //头键
        var len = relaName.length
        // let relaName = this.relationshipModuleName
        let lastName = relaName[len - 1] //最后一个模型
        var resultEle = {}
        relaName.forEach(val => {
            var aa = data.filter(ele => val == (ele == null ? '' : ele.ModuleName))
            resultEle[val] = aa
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
    async getAttributeList() {
        try {
            var allrelation = await this.getData("ralationship/getModuleRalationshipByLevel.do",
                {
                    selectedModuleID: this.ModuleID,
                    ralationshipLevel: 0
                })
            console.log(allrelation)
            if (allrelation['code'] == '000000') {
                this.relationTreeModule = allrelation['data']
            }
            this.instanceID = -1
            let url = "warehouse/getWarehouseInstanceAttributes.do?moduleID=" + this.ModuleID
            let info = await this.getData(url)
            if (info['code'] == '000000') {
                this.attributeList = info['data']
                this.attributeID = this.attributeList[0].attributesID
            }
            let param = {
                moduleID: this.ModuleID,
                pageSize: 16,
                pageNum: 1
            }
            let instanceData = await this.getData("instance/queryInstance.do", param)
            // console.log(instanceData)
            if (instanceData['code'] == '000000') {
                this.instanceList = instanceData['data']
                this.relationInstanceList = this.instanceList['resultSet']
                return this.relationInstanceList
            }

        } catch (e) {
            console.log(e)
        }

    }

    async getModuleList() {
        let info = await this.getModuleData()
        this.moduleList = info['data']
        // console.log(info)
    }

    selectModule() {
        if (this.ModuleIDAndTableName !== '-1') {
            this.ModuleID = this.ModuleIDAndTableName.split(",")[0]
            this.ModuleTableName = this.ModuleIDAndTableName.split(",")[1]
            this.firstModuleName = this.ModuleIDAndTableName.split(",")[2].split("(")[0]
            this.getAttributeList()
            this.instanceName = ''
            this.selected = -1
            this.isOpenList.up = false;
            this.isOpenList.down = false;
            this.tableHeader = []
            this.relationInstanceList = []
        }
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

    showList(n: number) {
        if (n == 1) {
            this.isOpenList.down = !this.isOpenList.down
        }
        if (n == 2) {
            this.isOpenList.up = !this.isOpenList.up
        }
    }

    selected: number | string = -1

    instanceInfo: any = []

    tableHeader: Array<any> = []

    async selectModuleRelationship(info: any, index: number | string) {
        // info.select = true;
        if (info.instance.length !== 0) {
            let param = 'moduleID' + info.ralationshipModuleID
            let url = "warehouse/getWarehouseInstanceAttributes.do?" + param
            let selectedAttrData = await this.getData(url)
            this.selected = index;
            this.instanceInfo = info.instance;
            this.tableHeader = selectedAttrData['data']
        }

        console.log(index)
    }

    focusInput() {
        this.isShowDownList = true
    }

    blurInput() {
        setTimeout(() => {
            this.isShowDownList = false;
        }, 500);
    }

    instanceName: string = ""
    getRelationInstance(item: any) {
        this.instanceName = item.name2
        this.instanceID = item.ID
        this.getRelationList()
    }

    relationInstanceList: Array<any> = []
    selectIns() {
        console.log('上', this.instanceName)
        this.relationInstanceList = this.instanceList['resultSet'].filter((val: any) => {
            return val['name2'].indexOf(this.instanceName) > -1
        })
        console.log("下", this.instanceName)
        console.log(this.instanceList['resultSet'])
        console.log(this.relationInstanceList)
    }

    getNodePath(node: Array<any>, key?: number | string, value?: string | number) {
        // this.temppath = []
        this.temppath.push({
            selectedModuleID: node['ralationshipModuleID'],
            ralationShipID: node['ralationshipID'],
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
        // alert("回车事件")
        // this.resultSearch = 
        this.resultSearch = this.detailRelationListArray.filter((val: any) => {
            return val.indexOf(key)
        })
    }
}

