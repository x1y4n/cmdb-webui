import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges, SimpleChange } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare var $: any
@Component({
    selector: 'sel-table',
    templateUrl: '../view/sel-table.component.html',
    styleUrls: ['../view/style.css']
})
export class SelTableComponent implements OnInit, OnChanges {


    // @Output()
    // selOption: EventEmitter<any> = new EventEmitter<any>()
    // @Output()
    // selIns: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    dataSubmit = new EventEmitter()
    @Output()
    insChange = new EventEmitter()
    @Output()
    initOver = new EventEmitter()

    listShow: boolean = false

    @Input() selectedInstanceID: number;
    //当前的全部moduleinfo
    @Input()
    data: any = {}
    @Input()
    isRelationShipEditable: boolean
    @Input()
    initId: any

    //编辑状态下已经关联的实例
    selectData: Array<any> = []
    //过滤后显示的数据
    dataShown: any = {}

    //table表头 ralationshipModuleID==>attributesName
    allTh: Array<any> = []

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }

    //表格名称显示全长
    getStyle(th: string) {
        if (th === '名称') {
            return { 'width': 'auto' }
        } else {
            return { 'max-width': '90px' }
        }
    }
    async ngOnInit() {
      await this.getAttrnameAsTh()
      this.initOver.emit(this.initId)
    }

    ngOnChanges() {

        
        this.selectData = []
        for (let ins of this.data.instance) {
            if (ins.private_selected) {
                this.selectData.push(ins)

            }
        }

        let emitData = {}
        emitData = {
            id: this.data.ralationshipID,
            data: this.selectData
        }
        this.dataSubmit.emit(emitData)
        this.dataShown = this.data
    }

    //获取当前模型的属性作为表头
    getAttrnameAsTh() {
      return new Promise(resolve => {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.data.ralationshipModuleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                for (let th of data.data) {
                    this.allTh.push(th.attributesName)
                }
            }
            resolve(true)
        })
      })
    }

    //选中列表中的数据
    select(data: any) {
        //选中的 如果已经在selectData中则去除 不在则push
        this.listShow = false
        if (this.selectData.length == 0) {
            this.selectData.push(data);
            // this.data.instance.push(data);
            for (let ins of this.data.instance) {
                if (ins.private_id == data.private_id) {
                    ins.private_selected = true
                }
            }
        } else {
            for (let i = 0; i < this.selectData.length; i++) {
                if (this.selectData[i]['名称'] == data['名称']) {
                    this.selectData.splice(i, 1)
                    for (let ins of this.data.instance) {
                        if (ins.private_id == data.private_id) {
                            ins.private_selected = false
                        }
                    }
                    break
                } else if (i == this.selectData.length - 1 && this.selectData[i]['名称'] != data['名称']) {
                    this.selectData.push(data)
                    // this.data.instance.push(data)
                    for (let ins of this.data.instance) {
                        if (ins.private_id == data.private_id) {
                            ins.private_selected = true
                        }
                    }
                    break
                }
            }
            
        }
        let emitData = {}
        emitData = {
            id: this.data.ralationshipID,
            data: this.selectData
        }
        this.dataSubmit.emit(emitData)

    }
    //移除选中项
    remove(i: any, data: any) {
        this.selectData.splice(i, 1)
        for (let ins of this.data.instance) {
            if (ins.private_id == data.private_id) {
                ins.private_selected = false
            }
        }
        let emitData = {}
        emitData = {
            id: this.data.ralationshipID,
            data: this.selectData
        }
        this.dataSubmit.emit(emitData)
    }

    keyword: string = "";
    //获取焦点展示列表
    show() {
        if (this.listShow) {
            this.fade();
        } else {
        this.listShow = true
        let url = 'instance/getSingleRelationshipedInstance.do?'
        let param;
        if (!this.selectedInstanceID || this.selectedInstanceID == -1) {
            param = 'ralationshipID=' + this.data.ralationshipID + "&moduleID=" + this.data.selectedModuleID + "&keyword=" + this.keyword
        } else {
            param = 'ralationshipID=' + this.data.ralationshipID + "&moduleID=" + this.data.selectedModuleID + "&instanceID=" + this.selectedInstanceID + "&keyword=" + this.keyword
        }

        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.dataShown = data.data;
                if(this.data.ralationshipID === 148) {
                  this.dataShown.instance.forEach((ele: any) => {
                    ele['名称'] = `${ele['名称']}|${ele['工号']}|${ele['部门']}`  
                  });
                }
            } else {

            }
        })
        }
        // this.search()
    }
    //鼠标离开隐藏列表
    fade() {
        this.listShow = false
        this.keyword = ""
        // this.search()
    }
    search(str?: any) {

        // if (str != undefined && str.length != 0) {
        //     let ins = new Object
        //     ins = this.data
        //     let ins2 = new Object
        //     ins2['instance'] = ins['instance'].filter((val: any) => {
        //         return val['名称'].toUpperCase().indexOf(str.toUpperCase()) != -1;
        //     })
        //     this.dataShown = ins2
        // } else {
        //     this.dataShown = this.data
        // }
        if (str != undefined) {
            this.keyword = str
        }
        let url = 'instance/getSingleRelationshipedInstance.do?'
        let param;
        if (this.selectedInstanceID == undefined || this.selectedInstanceID == -1) {
            param = 'ralationshipID=' + this.data.ralationshipID + "&moduleID=" + this.data.selectedModuleID + "&keyword=" + this.keyword
        } else {
            param = 'ralationshipID=' + this.data.ralationshipID + "&moduleID=" + this.data.selectedModuleID + "&instanceID=" + this.selectedInstanceID + "&keyword=" + this.keyword

        }

        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.dataShown = data.data;
                if(this.data.ralationshipID === 148) {
                  this.dataShown.instance.forEach((ele: any) => {
                    ele['名称'] = `${ele['名称']}|${ele['工号']}|${ele['部门']}`  
                  });
                }
            } else {

            }
        })

    }

    // @Input() editModuleIns: any;
    //双击展示改row详细信息 传ins信息给父 private_id  名称
    showDetail(data: any) {
        // data.ID = data.private_id
        // data.moduleID = data.private_moduleID;
        // data.relationshipModuleID = data.private_ralationshipModuleID;
        // let param = {
        //     ID: data.private_id,
        //     名称: data['名称'],
        //     moduleID: data.private_moduleID
        // }
        // alert(data.ID+ "and" + data.moduleID)
        this.insChange.emit(data)

    }
}