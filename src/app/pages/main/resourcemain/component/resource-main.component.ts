import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import * as FileSaver from 'file-saver';
import { CmdbService } from '../../../../core/service/cmdb-service.service';
import * as XLSX from 'xlsx';
import {
    FormBuilder,
    FormGroup,
    FormControl
} from '@angular/forms'

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var layer: any;
@Component({

    selector: 'resource-main',
    templateUrl: './../view/resource-main.component.html',
    styleUrls: ['./style.css']
})
export class ResourceMainComponent implements OnInit {
    validateForm: FormGroup;
    _value: string = ""
    exportLoading: Boolean = false
    controlArray: any = [
        { name: 'IP', key: 'ipQueryItem' }, { name: '主机名', key: 'zjNameQueryItem' }, { name: '产品序列号', key: 'serialNumberQueryItem' }, { name: '维护组', key: 'mgNameQueryItem' }, { name: '所属应用系统', key: 'sysNameQueryItem' }
    ];
    resetForm() {
        this.validateForm.reset();
    }
    _allChecked = false;
    // _disabledButton = true;
    // _checkedNumber = 0;
    _displayData: Array<any> = [];
    _operating = false;
    _dataSet = [];
    _indeterminate = false;

    _displayDataChange($event) {
        this._displayData = $event;
    };

    _refreshStatus() {
        const allChecked = this._displayData.every(value => value.checked === true);
        const allUnChecked = this._displayData.every(value => !value.checked);
        this._allChecked = allChecked;
        this._indeterminate = (!allChecked) && (!allUnChecked);
        // this._disabledButton = !this._dataSet.some(value => value.checked);
        // this._checkedNumber = this._dataSet.filter(value => value.checked).length;
    };
    exportFile() {
        // 导出文件
        let final = []
        this._dataSet.forEach(item => {
            if (item.checked) {
                final.push(item)
            }
        })
        if(final.length === 0){
            toastr["warning"]("请选择导出内容");
            return
        }
        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(final);
        const workbook: XLSX.WorkBook = { Sheets: { 'data': worksheet }, SheetNames: ['data'] };
        const excelBuffer: any = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        //这里类型如果不正确，下载出来的可能是类似xml文件的东西或者是类似二进制的东西等
        this.saveAsExcelFile(excelBuffer, "模板");
    }
    saveAsExcelFile(buffer: any, fileName: string) {
        const data: Blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
        });
        FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + '.xls');
        // 如果写成.xlsx,可能不能打开下载的文件，这可能与Excel版本有关
    }
    _checkAll(value) {
        if (value) {
            this._displayData.forEach(data => data.checked = true);
        } else {
            this._displayData.forEach(data => data.checked = false);
        }
        this._refreshStatus();
    };

    _operateData() {
        this._operating = true;
        setTimeout(_ => {
            this._dataSet.forEach(value => value.checked = false);
            this._refreshStatus();
            this._operating = false;
        }, 1000);
    };

    constructor(private fb: FormBuilder, private CmdbService: CmdbService, ) {
    }

    //页面的高度自适应
    pageHeight: number
    tabHeight: number
    isVisible = false;
    allChecked = false;
    indeterminate = true;
    loadingData = false
    checkOptionsOne = [
        { label: 'Apple', value: 'Apple', checked: true },
        { label: 'Pear', value: 'Pear', checked: false },
        { label: 'Orange', value: 'Orange', checked: false },
    ];

    updateAllChecked() {
        this.indeterminate = false;
        if (this.allChecked) {
            this.checkOptionsOne.forEach(item => item.checked = true);
        } else {
            this.checkOptionsOne.forEach(item => item.checked = false);
        }
    }

    updateSingleChecked() {
        if (this.checkOptionsOne.every(item => item.checked === false)) {
            this.allChecked = false;
            this.indeterminate = false;
        } else if (this.checkOptionsOne.every(item => item.checked === true)) {
            this.allChecked = true;
            this.indeterminate = false;
        } else {
            this.indeterminate = true;
        }
    }
    showModal = () => {
        this.isVisible = true;
    }

    handleOk = (e) => {
        this.isVisible = false;
        this.exportLoading = true
    }

    handleCancel = (e) => {
        this.isVisible = false;
    }
    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 110


        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 110
                // console.log(this.pageHeight);
            });
        this.validateForm = this.fb.group({});

        for (let i of this.controlArray) {
            this.validateForm.addControl(i.key, new FormControl());
        }
        this._dataSet = []
        this.getList()
    }
    getList() {
        const that = this
        // that.loadingData = true
        setTimeout(() => {
            that._dataSet = [{'ip':"111",'产品序列号':'1111111111111111111111111111111','机柜编号':'12111111111111111111111'}]
        }, 100);
        
        // $.ajax({
        //     type: "POST",
        //     xhrFields: { withCredentials: true },
        //     url: config.webServer + "es/resourceSearch.do",
        //     data: this.validateForm.value,
        //     success: function (data: any) {
        //         if (data.code == "000000") {
        //             setTimeout(() => {
        //                 that._dataSet = data.data.resultSet
        //                 that.loadingData = false
        //                 that._allChecked = false
                        
        //             }, 10);
        //         } else {
        //             that.loadingData = false
        //             that._dataSet = []
        //             that._allChecked = false
        //             toastr["warning"](data.message);
        //         }
        //     },
        //     dataType: "json"
        // });
    }

    search() {
        this.getList()
    }

    seleceAllPage() {
        this._allChecked = true
        this._dataSet.forEach(data => data.checked = true);
    }
    wait: any;
    ids: any[] = [];
    selRow: any = {}
    selRowName: string = ''
    //CI属性名称和值
    insAttrData: Array<any> = []
    // 弹窗列表
    modalList: any[] = [];
    //属性分组
    attrGroup: Array<any> = []
    //属性数据
    attrData: Array<any> = []
    //CI关系
    InsRela: Array<any> = []

    //所有关系分组
    allRelaGroup: Array<any> = []
    title: string = '模型'
    async showDetail(row: any) {
        this.title = row.ip
        if (this.ids.indexOf(row.ModuleInstanceID) != -1) {
            return;
        }
        this.wait = layer.open({
            type: 3,
            time: 5000,
            zIndex: layer.zIndex,
            success: function (layero: any) {
                layer.setTop(layero);
            },
        });
        this.selRow = row
        let url = 'instance/queryInstance.do?moduleID=83' + '&pageSize=99999&pageNum=1&instanceID=' + row['实例ID'];
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.selRowName = data.data.resultSet[0]['名称'];
                this.insAttrData = data.data.resultSet[0];
                this.getAttrGroup();
                this.getAttrData('83');
                this.getAllRelaGroup('83');
                setTimeout(() => {
                    this.showLayer(row);
                }, 1000);
            }
        });
        let tempins = await this.getInsRela('83', row['实例ID']);
        setTimeout(() => {
            for (let temp of this.modalList) {
                if (temp.modalId == row['实例ID']) {
                    temp['InsRela'] = tempins;
                    temp['isLoadingFinish'] = true;
                }
            }
        }, 1000);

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

    //获取模型下数据
    getAttrData(moduleID: any) {
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + moduleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.attrData = data.data
                // return data.data
            }

        });
        // this.data = data['data'];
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
    //获取所有关系分组 带moduleid则只返回关系组下有CI的组
    getAllRelaGroup(moduleID?: string) {
        let url = ''
        if (moduleID && moduleID != undefined) {
            url = 'ralationshipGroup/getRalationshipGroupList.do?moduleID=' + moduleID
        } else {
            url = 'ralationshipGroup/getRalationshipGroupList.do'
        }
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.allRelaGroup = data.data

            }
        })
    }
    //获取当前模型全部CI关系
    getInsRela(moduleID: string, insID: string) {
        return new Promise((resolve) => {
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
                                resolve(this.InsRela);
                                // return this.InsRela
                            }
                        })
                    }
                }
            })
        })

    }
    // 弹窗
    showLayer(row: any) {
        let that = this;
        var mlength = that.modalList.length;
        that.ids.push(row['实例ID']);
        that.modalList.push({
            modalId: row['实例ID'],
            allRelaGroup: that.allRelaGroup,
            title: that.title,
            attrGroup: that.attrGroup,
            insAttrData: that.insAttrData,
            attrData: that.attrData,
            InsRela: that.InsRela,
            newModInsFlag: 1,
            isFade: true,
            selRow: row,
            mainMDiv: false,
            isLoadingFinish: false,
        });
        console.log(that.modalList);
        setTimeout(() => {
            layer.open({
                type: 1,
                title: that.title,
                content: $(`#${row['实例ID']}`),
                area: ['1150px', '650px'],
                shade: 0,
                maxmin: true,
                moveOut: true,
                offset: 'auto',
                zIndex: layer.zIndex,
                success: function (layero: any) {
                    layer.setTop(layero);
                    layer.close(that.wait);
                },
                end: function () {
                    //右上角关闭回调
                    that.modalList.splice(mlength, 1);
                    that.ids.splice(that.ids.indexOf(row['实例ID']), 1);
                },
            });
        }, 500);

    }


}