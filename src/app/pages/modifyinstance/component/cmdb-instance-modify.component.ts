import { Component, OnInit, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { SelTableComponent } from '../../../core/selTable/component/sel-table.component'
// import { SingleSearchComponent } from '../../../core/dropdown/component/single-search.component'

declare var toastr: any;
declare var $: any;
declare var layer: any;

@Component({
    selector: 'cmdb-instance-modify',
    templateUrl: './../view/cmdb-instance-modyfy.component.html',
    styleUrls: ['./style.css']
})

export class CmdbInstanceModifyComponent implements OnInit, OnChanges {
    constructor(private CmdbService: CmdbService, private router: Router) { }

    //是否进入实例拓扑
    @Input()
    isTopoViewInstance: boolean;

    //父组件点击编辑实例所属模型ID
    @Input()
    tabInfos: number;
    //父组件点击编辑传入实例ID
    @Input()
    selectedInstanceID: number;
    @Input()
    isEdit: boolean;
    //是否当前实例，用于判断是否可编辑
    isCurrentInstance: boolean = true;
    //是否可编辑关系分组
    isRelationShipEditable: boolean = true;
    //暂存上一层实例模型ID和实例ID
    lastInstanceInfo: Array<any> = [];
    //所有关系分组
    @Input()
    allRelaGroup: Array<any> = [];
    //模型属性分组
    @Input()
    attrGroup: Array<any> = [];
    //实例所有属性、关系信息
    allInfo: Array<any> = [];
    oldallInfo: Array<any> = [];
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
    }];
    //时间轴数据
    timelineData: Array<any> = []
    timelineDatas: Array<any> = []
    isFade = true
    //实例编辑模型
    editModuleIns: any = {};
    dataLoaded: boolean = false
    oldeditModuleIns: any = {};
    //实例引用数据
    insRefData: any = {};
    oldinsRefData: any = {};
    //验证实例输入
    validInsFlag: string = '';
    //新增模型实例tab页
    newModInsFlag: number = 1;
    //所有下拉菜单数据数组 最终数据
    allOptionData: Array<any> = [];
    //模型关系数据
    relaData: Array<any> = [];
    allTh: any = [];
    //编辑或新增实例flag 新增0 编辑1
    title: string = '';
    //保存新增编辑实例
    saveInsArr: Object = {};
    //关闭弹框刷新实例列表，同时重置实例ID和模型ID
    @Output()
    closeModal = new EventEmitter()

    @Output()
    backToTopoView = new EventEmitter()
    @Output()
    clickIns = new EventEmitter()
    @Input()
    maintainGroupID: number;

    saveArg: any;

    marginBottom: number;

    CICodeData: any = {
        "attributesGroupID": 0,
        "attributesGroupName": '基础属性',
        "attributesID": -1,
        "attributesName": 'CICode',
        "attributesType": 'STRING',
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
    };
    disabledSave:Boolean = false;
    initIdList: any = []
    ngOnInit() {
        this.changeNewModInsFlag(1)


    }

    ngOnChanges(changes: SimpleChanges) {
        this.editModuleIns = this.editModuleIns || {}
        if (this.isEdit) {
            if (this.selectedInstanceID != -1) {
                this.title = '编辑';
            } else {
                this.title = '新增';
                this.editModuleIns = {}
                this.initEmptyData();
            }
            this.isCurrentInstance = true;
            if (changes['tabInfos'] !== undefined) {
                if (changes['tabInfos'].currentValue != changes['tabInfos'].previousValue) {
                    this.lastInstanceInfo = []
                }
            }
            if (this.lastInstanceInfo.length !== 0) {
                this.tabInfos = this.lastInstanceInfo[0].moduleID
            }
        } else {
            this.title = '查看'
        }
        if ((changes['selectedInstanceID'] != null) && this.selectedInstanceID != -1 && (changes['selectedInstanceID'].currentValue != changes['selectedInstanceID'].previousValue)) {
            this.initData();
        }
    }

    //初始化数据
    initData() {
        this.disabledSave = true
        this.getAllModuleInfo();
        this.getAllRelaGroup();
        this.getAttrGroup();
        // if(this.isCurrentInstance) {
        this.getmoduleInstance();
        this.getTimeLineData();

        this.getAttributesList();
        
    }

    getInitData(data: any, allInfo: any) {
      this.initIdList.push(data)
      let baseInfo = allInfo.filter((item: Object) => {
        return item['ralationshipGroupName'] === '基础关系'
      })
      if(this.initIdList.length === baseInfo.length) {
        this.disabledSave = false
      }
    }
    //新增实例
    initEmptyData() {
        this.getAllModuleInfo();
        this.getAllRelaGroup();
        this.getAttrGroup();
        this.getAttributesList();
        this.newModInsFlag = 1;
        this.dataLoaded = true
    }

    fadeShow() {
        this.isFade = !this.isFade;
    }
    //获取所有关系分组
    getAllRelaGroup() {
        let url = ''
        if (this.tabInfos && this.tabInfos != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + this.tabInfos
        } else {
            url = 'ralationshipGroup/getRalationshipGroupList.do'
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data['data']

            }
        })
    }

    //属性分组方法
    //获取模型属性分组
    getAttrGroup() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
                this.isRelationShipEditable = this.attrGroup[0].editable;
                if (!this.isCurrentInstance || !this.isEdit) {
                    this.isRelationShipEditable = false;
                }
            }
        })
    }

    //改变Tab
    // previceObject: any;
    changeNewModInsFlag(ralationshipGroupID: number) {
        // this.previceObject = [...this.editModuleIns];
        this.newModInsFlag = ralationshipGroupID;
        // if(!this.isCurrentInstance || !this.isEdit) {
        //     this.isRelationShipEditable = false;
        // } else {
        //    for( let group of this.allRelaGroup){

        //         this.isRelationShipEditable = group.editable;

        //    }
        // }
    }

    //根据模型ID获取属性列表
    getAttributesList() {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.data = data['data'];
                this.data.splice(1, 0, this.CICodeData)
                this.getOptionData();
            }
        })
    }

    //获取模型实例数据表
    getmoduleInstance() {
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + this.selectedInstanceID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.editModuleIns = data['data']['resultSet'][0];
                this.dataLoaded = true
                if (data['data']['resultSet'][0]) {
                    this.oldeditModuleIns = JSON.parse(JSON.stringify(data['data']['resultSet'][0]));
                    this.maintainGroupID = data['data']['resultSet'][0].MaintainGroupID;
                }

            }
        })
    }
    //获取时间轴数据
    getTimeLineData() {
        let that = this;
        let url = 'warehouse/getRecord.do?moduleID=' + this.tabInfos + '&instanceID=' + this.selectedInstanceID
        that.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                that.timelineDatas = data.data
                that.timelineData = []
                that.timelineDatas.forEach((item: any) => {
                    if (item.description == null) {
                        const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.content.substring(item.content.indexOf(" "), item.content.length), 'time': item.time, 'changeFormNumber': item.changeFormNumber  }
                        that.timelineData.push(T)
                    } else {
                        var fit = item.content.substring(item.content.indexOf(" "), item.content.indexOf("关")).trim()
                        if (fit == '删除' || fit == '新增' || fit == '新增-待审批') {
                            const L = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': ' ', 'oldData': item.content.substring(item.content.indexOf(" "), item.content.indexOf("系") + 1).trim(), 'newData': item.description.substring(item.description.indexOf("与"), item.description.indexOf("系") + 1), 'time': item.time, 'changeFormNumber': item.changeFormNumber  }
                            that.timelineData.push(L)
                        } else {
                            if (item.description.indexOf('[') != -1) {

                                for (let temp of item.description.split('，')) {
                                    if (temp.length > 0) {
                                        temp = temp + '，'
                                        const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': temp.substring(temp.indexOf("[") + 1, temp.indexOf("]由")), 'oldData': temp.substring(temp.indexOf("由[") + 2, temp.indexOf("]改")), 'newData': temp.substring(temp.indexOf("为[") + 2, temp.indexOf("]，")), 'time': item.time, 'changeFormNumber': item.changeFormNumber  }
                                        that.timelineData.push(T)
                                    }

                                }
                            } else {
                                const T = { 'user': item.content.substring(0, item.content.indexOf(" ")), 'type': '', 'oldData': '', 'newData': item.description, 'time': item.time, 'changeFormNumber': item.changeFormNumber  }
                                that.timelineData.push(T)
                            }

                        }
                    }
                })
            }
        })
    }


    getAllModuleInfo() {
        let url = ''
        if (this.selectedInstanceID != -10000) {
            //编辑
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos + '&instanceID=' + this.selectedInstanceID
        } else {
            //新增
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.tabInfos
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.allInfo = data.data;
                let baseInfo = this.allInfo.filter((item: Object) => {
                  return item['ralationshipGroupName'] === '基础关系'
                })
                if(baseInfo.length === 0 || this.selectedInstanceID === -10000) this.disabledSave = false
                this.oldallInfo = JSON.parse(JSON.stringify(data.data));
                for (let relaData of data.data) {
                    let selectData = []
                    for (let ins of relaData.instance) {
                        if (ins.private_selected) {
                            selectData.push(ins)
                        }
                    }
                    let emitData = {}
                    emitData = {
                        id: relaData.ralationshipID,
                        data: selectData
                    }
                    this.getRelaData(emitData, relaData.attributesID);
                }
            }
        })
    }

    //返回上一层实例
    // showLastInstanceInfo() {
    //     if (this.lastInstanceInfo.length > 0) {
    //         if (this.lastInstanceInfo.length == 1) {
    //             this.isCurrentInstance = true;
    //         } else {
    //             this.isCurrentInstance = false;
    //         }
    //         this.selectedInstanceID = this.lastInstanceInfo[this.lastInstanceInfo.length - 1].instanceID;
    //         this.tabInfos = this.lastInstanceInfo[this.lastInstanceInfo.length - 1].moduleID;
    //         this.lastInstanceInfo.splice(this.lastInstanceInfo.length - 1, 1)
    //         if (this.selectedInstanceID == -1) {
    //             this.editModuleIns = this.saveArg;
    //             this.initEmptyData()
    //         } else {
    //             this.initData();
    //         }

    //     }
    // }

    selectTitle: any;
    dataSubmitI(event: any, a: any, type: string) {
        // this.selectTitle = event;
        if (type == 'OPTION') {
            this.editModuleIns[a] = event
        } else {
            this.editModuleIns[a] = event;
        }

    }

    getOptionData() {
        for (let par of this.data) {
            if (par.attributesType == 'OPTION') {
                let url = 'moduleAttributes/getAttributesOption.do?attributesID=' + par.attributesID
                this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                    if (data["code"] == "000000") {
                        let obj: any = {}
                        let str = data['data'][0]['Value']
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
                    } else {

                    }
                })
            } else if (par.attributesType == 'REFERENCE') {
                //实例取引用attrid发请求获取属性下引用模型中的实例                            
                this.getInsRef(par)
            }
        }
    }

    //实例取引用attrid发请求获取属性下引用模型中的实例
    getInsRef(attr: any) {
        let url = 'moduleAttributes/getAttributesReference.do?attributesID=' + attr.attributesID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                let result = data.data;
                if(result[0].hasOwnProperty("工号")){
                    // 支持人员增加工号和部门
                    result = data.data.map((itemd:any) => {
                        return {
                            ID: itemd.ID,
                            Name: itemd.Name+ '|'+itemd['工号']+ '|'+itemd['部门']
                        }
                    })
                }
                this.insRefData[attr.attributesName] = result;
                this.oldinsRefData[attr.attributesName] = JSON.parse(JSON.stringify(result))
            }
        })
    }

    //实例验证
    validateIns(param: any, val: string) {
        //验证数字
        if (param.attributesType == 'INTEGER') {
            ((/^[0-9]*$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID
        } else {
            ((/^-?\d+\.\d+$/.test(val)) || val == '') ? this.validInsFlag = '' : this.validInsFlag = param.attributesID
        }
    }

    //子发送来的双击row的id
    clickInsInfo(data: any) {
        this.clickIns.emit(data)
        // this.lastInstanceInfo.push({instanceID:this.selectedInstanceID,moduleID:this.tabInfos});

        // if(data.private_id == this.lastInstanceInfo[0].instanceID && data.private_moduleID == this.lastInstanceInfo[0].moduleID) {
        //     this.isCurrentInstance = true;
        // } else {
        //     this.isCurrentInstance = false;
        // }
        // this.selectedInstanceID = data.private_id;
        // this.tabInfos = data.private_ralationshipModuleID;
        // this.isCurrentInstance = false;
        // if(this.selectedInstanceID == -1) {
        //     this.saveArg = this.editModuleIns;
        // }
        // this.initData();

    }
    // 机柜坐标与u数自动
    onZBcChange(data: any) {
        let unum: any;
        let v = data.target.value
        if (v.indexOf('L') != -1 || v.indexOf('R') != -1) {
            v = v.substring(0, v.length - 1)
        }
        if (v.indexOf('-') != -1) {
            unum = Number(v.split('-')[1]) - Number(v.split('-')[0]) + 1
        } else if (v.trim().length > 0) {
            unum = 1;
        } else {
            unum = ''
        }


        this.editModuleIns['U数'] = unum;
        if (data.target.value.trim().length > 0) {
            this.editModuleIns['所在机柜内部坐标'] = 'U' + data.target.value;
        } else {
            this.editModuleIns['所在机柜内部坐标'] = "";
        }





    }

    //获取selTable选中数据
    getRelaData(data: any, attrid: any) {

        if (data.data.length > 0) {

            if (attrid != null && this.isEdit) {
                for (let i of this.data) {
                    if (i.attributesID == attrid) {
                        if (this.editModuleIns) {
                            this.editModuleIns[i.attributesName] = data.data[0]['名称'];
                        }
                        this.insRefData[i.attributesName] = data.data[0]['private_id'];
                    }
                }
            }
            this.saveInsArr[data.id] = []
            let k: any
            for (let i in this.allInfo) {
                if (this.allInfo[i]['ralationshipID'] == data.id) {
                    this.allInfo[i]['instance'] = []
                    k = i
                }
            }
            for (let obj of data.data) {
                this.saveInsArr[data.id].push(obj.private_id)
                obj.private_selected = true
                this.allInfo[k]['instance'].push(obj)
            }
        } else {

            if (attrid != null && this.isEdit) {
                for (let i of this.data) {
                    if (i.attributesID == attrid) {
                        if (this.editModuleIns) {
                            this.editModuleIns[i.attributesName] = "";
                        }

                        this.insRefData[i.attributesName] = "";
                    }
                }
            }
            for (let i in this.allInfo) {
                if (this.allInfo[i]['ralationshipID'] == data.id) {
                    this.allInfo[i]['instance'] = []
                }
            }
            this.saveInsArr[data.id] = []
        }
    }

    //保存新增模型实例
    saveInstance() {
        let instanceAttributes: any = {};
        //首先将实例属性名称转换成实例字段名
        for (let attribute of this.data) {
            if (attribute.attributesType == 'REFERENCE') {
                if (this.insRefData[attribute.attributesName].length > 0) {
                    for (let ref of this.insRefData[attribute.attributesName]) {
                        if (ref.Name == this.editModuleIns[attribute.attributesName]) {
                            instanceAttributes[attribute.instanceColumnName] = ref.ID
                        }
                    }
                    instanceAttributes[attribute.instanceColumnName] =instanceAttributes[attribute.instanceColumnName]?instanceAttributes[attribute.instanceColumnName]:''
                } else {
                    instanceAttributes[attribute.instanceColumnName] = ''
                }
            } else {
                instanceAttributes[attribute.instanceColumnName] = this.editModuleIns[attribute.attributesName]
            }
        }
        instanceAttributes['instanceID'] = this.editModuleIns['ID']
        for (let rela of this.relaData) {
            // 0 1v1  1 1vN  2 Nv1  3 NvN
            if (this.tabInfos == rela.selectedModuleID) {
                if (rela['limitCodition'] == 0 || rela['limitCodition'] == 2) {
                    if (this.saveInsArr[rela['ralationshipID']] != undefined && this.saveInsArr[rela['ralationshipID']].length > 1) {
                        toastr["error"]('该模型只能有一个CI与' + rela['ralationshipModule'] + '存在' + rela['ralationshipTypeName'] + '关系', "模型CI");
                        return false
                    }
                }
            } else if (this.tabInfos == rela.ralationshipModuleID) {
                if (rela['limitCodition'] == 0 || rela['limitCodition'] == 1) {
                    if (this.saveInsArr[rela['ralationshipID']] != undefined && this.saveInsArr[rela['ralationshipID']].length > 1) {
                        toastr["error"]('该模型只能有一个CI与' + rela['ralationshipModule'] + '存在' + rela['ralationshipTypeName'] + '关系', "模型CI");
                        return false
                    }
                }
            }
        }
        if (this.title == '新增') {
            //新增实例
            //发送请求保存新增的实例
            let url = 'maintainGroup//addInstance.do?moduleID=' + this.tabInfos + '&maintainGroupID=' + this.maintainGroupID
            let params = 'instance=' + JSON.stringify(instanceAttributes) + '&relationship=' + JSON.stringify(this.saveInsArr)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"](data['message'], "模型CI");
                    this.removeInsOrder(2);
                    this.CmdbService.treeFresh.emit(true)
                } else {
                    toastr["error"](data['message'], "模型CI");
                    return false
                }
            })
        } else {
            //编辑实例
            let tempinstance = JSON.stringify(instanceAttributes).replace(/&/g, "%26");
            let url = 'maintainGroup/modifyInstance.do?moduleID=' + this.tabInfos + '&maintainGroupID=' + this.maintainGroupID
            let params = 'instance=' + tempinstance + '&relationship=' + JSON.stringify(this.saveInsArr)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"](data['message'], "模型CI");
                    this.closeModal.emit();
                    this.removeInsOrder(2);
                    this.initData();
                } else {
                    toastr["error"](data['message'], "模型CI");
                }
            })
        }
    }



    // 不点返回，直接点右上角x，也需要清除记录
    removeInsOrder(clicktype: any) {
        let that = this;
        if (that.isTopoViewInstance) {
            //说明进入了实例拓扑的详情页
            that.backToTopoView.emit()
        }
        //清除记录

        that.isCurrentInstance = true;
        that.lastInstanceInfo = [];
        if (clicktype == 1) {
            if (JSON.stringify(that.editModuleIns) == JSON.stringify(that.oldeditModuleIns) && JSON.stringify(that.insRefData) == JSON.stringify(that.oldinsRefData) && JSON.stringify(that.allInfo) == JSON.stringify(that.oldallInfo)) {
                that.closeModal.emit();
            } else {
                layer.confirm('是否要保存', {
                    btn: ['保存', '取消'], //按钮
                    zIndex: layer.zIndex,
                    success: function (layero: any) {
                        layer.setTop(layero);
                    },
                }, function (index: any) {
                    that.saveInstance();
                    layer.close(index);
                }, function () {
                    that.closeModal.emit();
                });
            }

        }
        if (clicktype == 2) {
            that.closeModal.emit();
        }
    }
    sildeDown() {

    }
}