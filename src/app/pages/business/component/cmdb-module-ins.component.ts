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
    selector: 'cmdb-module-ins',
    templateUrl: './../view/cmdb-module-ins.component.html',
    styleUrls: ['./style.css']
})
export class CmdbModuleInsComponent implements OnChanges, OnInit {

    //所有关系分组
    allRelaGroup: Array<any> = []

    //新建模型实例tab页
    newModInsFlag: number = 1

    //模型属性分组
    attrGroup: Array<any> = []

    //模型属性数据
    data: Array<any> = []

    //验证实例输入
    validInsFlag: string = ''

    //保存新建编辑实例
    saveInsArr: object = {}

    //第一次父组件传moduleid
    @Input()
    moduleID: string
    @Input()
    insTitle: string
    //编辑实例传入insid
    @Input()
    ins: any

    //实例编辑模型
    editModuleIns: object = {}

    //当前模型所有信息
    allInfo: Array<any> = []

    //modal显示的ins name
    selRowName: string = ''

    //实例下拉菜单最终数据
    selOptions: any = {}
    //所有下拉菜单数据数组 最终数据
    allOptionData: Array<any> = []

    //实例引用的最终数据
    selRef: any = {}
    //实例引用数据
    insRefData: any = {}

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }
    ngOnInit() {
        $('#relaDetail').modal('hide')
        this.showData()
        this.getAllRelaGroup()
        this.getAttrGroup()
        this.getAllModuleInfo(this.ins.ID)
    }
    ngOnChanges() {
        this.newModInsFlag = 1
    }


    //模型属性数据 不包括不可用
    showData() {
        this.insRefData = {}
        this.allOptionData = []
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(datas => {
            if (datas["code"] == "000000") {
                this.data = datas['data'];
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
    //获取所有关系分组
    getAllRelaGroup() {
        let url = ''
        url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + this.moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data['data']
            }
        })
    }

    //获取模型属性分组
    getAttrGroup() {
        let url = 'attributesGroup/getAttributesGroup.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.attrGroup = data['data']
            }
        })
    }

    /*获取当前模型所有数据  
带insID为编辑实例 返回数据中instance select中true则为已关联实力 要在table中展示
不带则为新建实例 instance中所有select均为false table数据为空
*/
    getAllModuleInfo(insId?: string) {
        let url = ''
        if (insId != undefined) {
            //编辑
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.moduleID + '&instanceID=' + this.ins.ID
            for (let i in this.data) {
                this.editModuleIns[this.data[i]['instanceColumnName']] = this.ins[this.data[i]['attributesName']]
                if (this.data[i]['attributesType'] == 'OPTION') {
                    this.selOptions[this.data[i]['instanceColumnName']] = this.ins[this.data[i]['attributesName']]
                } else if (this.data[i]['attributesType'] == 'REFERENCE') {
                    this.selRef[this.data[i]['instanceColumnName']] = this.ins[this.data[i]['attributesName']]
                }
            }
            this.editModuleIns['instanceID'] = this.ins.ID
            // this.selOptions[ins.instanceColumnName] = this.editModuleIns[ins.instanceColumnName]
            console.log(this.editModuleIns)
        } else {
            //新建
            url = 'instance/getRelationshipedInstance.do?moduleID=' + this.moduleID
            for (let i in this.data) {
                this.editModuleIns[this.data[i]['instanceColumnName']] = []
                if (this.data[i]['attributesType'] == 'OPTION') {
                    this.selOptions[this.data[i]['instanceColumnName']] = []
                } else if (this.data[i]['attributesType'] == 'REFERENCE') {
                    this.selRef[this.data[i]['instanceColumnName']] = []
                }
            }
            this.editModuleIns['instanceID'] = ''
            // this.selOptions[ins.instanceColumnName] = this.editModuleIns[ins.instanceColumnName]
            console.log(this.editModuleIns)
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.allInfo = data.data
            }
        })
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

    //获取selTable选中数据
    getRelaData(data: any) {
        console.log(data)
        this.saveInsArr = {}
        if (data.data.length > 0) {
            if (data.data.length > 1)
            for (let obj of data.data) {
                this.saveInsArr[data.id].push(obj.private_id)
            }
        } else {
            this.saveInsArr[data.id] = []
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

    //获取双击的实例信息
    getInsSelect(data: any) {
        this.ins.ID = data.private_id
        this.selRowName = data['名称']
        $('#relaDetail').modal('show')
    }
}