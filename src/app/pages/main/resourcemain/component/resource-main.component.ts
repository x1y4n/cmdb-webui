import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpRequest, HttpResponse } from '@angular/common/http';
import { NzMessageService, UploadFile } from 'ng-zorro-antd';
import { Observable } from 'rxjs/Observable';
import * as FileSaver from 'file-saver';
// import { FileUploader } from 'ng2-file-upload';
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
export class ResourceMainComponent implements OnInit, AfterViewInit {
    // btnUploadIsDisabled: Boolean; //使上传按钮失效
    // selectFileName: any = "未选择文件";
    // uploader: FileUploader = new FileUploader({
    //     url: config.webServer +'instance/ipBulkQuery.do',
    //     method: 'POST',
    //     itemAlias: 'file',
    //     autoUpload: false,
    //     allowedFileType: ['xlsx', 'xls'],
    // });
    uploading = false;
    fileList: UploadFile[] = [];
    // 查询关键字
    keyword: string = ''
    validateForm: FormGroup;
    exportLoading: Boolean = false
    displayData: Array<any> = [];
    controlArray: any = [
        { name: 'IP地址', key: 'ipQueryItem' }, { name: '主机名', key: 'zjNameQueryItem' }, { name: '产品序列号', key: 'serialNumberQueryItem' }, { name: '维护组', key: 'mgNameQueryItem' }, { name: '所属应用系统', key: 'sysNameQueryItem' },
        { name: '运维负责人', key: 'opsPersonNameQueryItem' }
    ];
    stateList = [
        { text: '运行中', value: '运行中' },
        { text: '已关机', value: '已关机' },
        { text: '已下架', value: '已下架' }
    ];
    searchState: Array<any> = [];
    isFeedBack =false
    attributeValueIncorrect = false
    relationshipIncorrect = false
    feedbackip:any = ''
    feedbackinsid:any = ''
    // 错误反馈
    feedBackCancel(){
      this.isFeedBack = false
    }

    feedBackOk(){
        let that =this
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "dataFeedback/add.do",
            data: {attributeValueIncorrect:that.attributeValueIncorrect,relationshipIncorrect:that.relationshipIncorrect,hostIP:that.feedbackip,moduleID:'83',moduleInstanceID:that.feedbackinsid},
            success: function (data: any) {
                if (data.code == "000000") {
                    that.isFeedBack = false
                    toastr["success"]("错误反馈成功", "提示：");
                } else {
                    toastr["warning"](data.message);
                }
            },
            dataType: "json"
        });
    }
    errorFeedBack(ip:any,insid:any){
        this.attributeValueIncorrect = false
        this.relationshipIncorrect = false
        this.feedbackip = ip
        this.feedbackinsid = insid
        this.isFeedBack = true

    }
    beforeUpload = (file: UploadFile): any => {
        this.fileList =[]
        if(file.name.indexOf('.xlsx')>0){
            this.fileList.push(file);
            this.handleUpload()
        }else{
            toastr["warning"]("文件格式错误", "提示：");
        }
        return false
    }
    fileName =''
    handleUpload(): void {
        let that = this
        const formData = new FormData();
        this.fileList.forEach((file: any) => {
            that.fileName =file.name
            formData.append('file', file);
        });
        this.uploading = true;
        var xhr = new XMLHttpRequest();
        xhr.open('post', config.webServer + 'instance/ipBulkQuery.do', true);

        xhr.responseType = "blob"; // 返回类型blob
        xhr.withCredentials = true;
        xhr.send(formData)


        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                that.uploading = false
                var blob = xhr.response;
                var fileName = that.fileName;
                that.fileList =[]
                if (window.navigator.msSaveOrOpenBlob) {			// IE浏览器下
                    navigator.msSaveBlob(blob, fileName);
                } else {
                    var link = document.createElement("a");
                    link.href = window.URL.createObjectURL(blob);
                    link.download = fileName;
                    link.click();
                    window.URL.revokeObjectURL(link.href);
                }
            }
        };

    }
    // selectedFileOnChanged(event: any) {
    //     // 打印文件选择名称
    //     this.btnUploadIsDisabled = false;
    //     this.selectFileName = event.target.value.substr(event.target.value.lastIndexOf("\\") + 1);
    //     console.log(this.selectFileName);
    // }

    // uploadFile() {
    //     // 上传
    //     this.btnUploadIsDisabled = true;
    //     this.uploader.queue[0].onSuccess = (response, status, headers) => {
    //         // 上传文件成功
    //         if (status === 200) {
    //             // 上传文件后获取服务器返回的数据
    //             this.btnUploadIsDisabled = false;
    //             var blob = new Blob([response],{type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
    //         });
    //             console.log('1',headers)
    //             var fileName = '实例.xls';
    //             if (window.navigator.msSaveOrOpenBlob) {			// IE浏览器下
    //                 navigator.msSaveBlob(blob, fileName);
    //             } else {
    //                 var link = document.createElement("a");
    //                 link.href = window.URL.createObjectURL(blob);
    //                 link.download = fileName;
    //                 link.click();
    //                 window.URL.revokeObjectURL(link.href);
    //             }
    //         } else {
    //             // 上传文件后获取服务器返回的数据错误
    //             this.btnUploadIsDisabled = false;
    //         }
    //     };
    //     this.uploader.queue[0].upload(); // 开始上传
    // }
    // selectFile() {
    //     document.getElementById("file").click();
    // }

    filterState(value: string[]): void {
        this.searchState = value;
        this.sortsearch();
    }
    resetForm() {
        this.validateForm.reset();
    }
    _allChecked = false;
    _dataSet: any = [];
    _indeterminate = false;


    currentPageDataChange($event: Array<any>): void {
        this.displayData = $event;
    }

    refreshStatus(): void {
        if (this.listOfDisplayData.length === 0) {
            this._allChecked = false
            this._indeterminate = false
            return
        }
        const allChecked = this.displayData.every(value => value.checked === true);
        const allUnChecked = this.displayData.every(value => !value.checked);
        this._allChecked = allChecked;
        this._indeterminate = (!allChecked) && (!allUnChecked);
    }

    _checkAll(value: boolean): void {
        this.displayData.forEach(data => data.checked = value);
        this.refreshStatus();
    }

    exportFile() {
        // 导出文件
        let final: any = []
        this.listOfDisplayData.forEach(item => {
            if (item.checked) {
                final.push({ 'IP': item.ip, '主机名': item['主机名'], '状态': item['状态'], '产品序列号': item['产品序列号'], '机柜编号': item['机柜编号'], '机柜坐标': item['内部坐标'], 'U数': item['U数'], '交换机': item['交换机'], '带外IP': item['带外IP'], '所属服务器名': item['所属服务器'], '所属应用系统': item['所属应用系统'], '运维负责人': item['运维负责人'] })
            }
        })
        if (final.length === 0) {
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


    constructor(private fb: FormBuilder, private CmdbService: CmdbService, private route: ActivatedRoute, private msg: NzMessageService) {
    }

    //页面的高度自适应
    pageHeight: number
    tabHeight: number
    isVisible = false;
    allrelaChecked = false;
    indeterminate = true;
    loadingData = false
    checkOptionsOne = [
        { label: 'Apple', value: 'Apple', checked: true },
        { label: 'Pear', value: 'Pear', checked: false },
        { label: 'Orange', value: 'Orange', checked: false },
    ];
    total: number = 0
    currentTotal: number = 0

    // 批量查询下载模板
    downloadFile(){
        var xhr = new XMLHttpRequest();
        xhr.open('post', config.webServer + 'instance/ipBulkQueryTemplateDownload.do', true);

        xhr.setRequestHeader("Content-type", "application/x-www-form-urlencoded");
        xhr.responseType = "blob"; // 返回类型blob
        xhr.withCredentials = true;
        xhr.send('')


        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                var blob = xhr.response;
                var fileName = 'ip批量查询模板.xlsx';
                if (window.navigator.msSaveOrOpenBlob) {			// IE浏览器下
                    navigator.msSaveBlob(blob, fileName);
                } else {
                    var link = document.createElement("a");
                    link.href = window.URL.createObjectURL(blob);
                    link.download = fileName;
                    link.click();
                    window.URL.revokeObjectURL(link.href);
                }
            }
        };

    }
    updateAllChecked() {
        this.indeterminate = false;
        if (this.allrelaChecked) {
            this.checkOptionsOne.forEach(item => item.checked = true);
        } else {
            this.checkOptionsOne.forEach(item => item.checked = false);
        }
    }

    updateSingleChecked() {
        if (this.checkOptionsOne.every(item => item.checked === false)) {
            this.allrelaChecked = false;
            this.indeterminate = false;
        } else if (this.checkOptionsOne.every(item => item.checked === true)) {
            this.allrelaChecked = true;
            this.indeterminate = false;
        } else {
            this.indeterminate = true;
        }
    }
    sortName: string | null = null;
    sortValue: string | null = null;
    sort(sort: { key: string; value: string }): void {
        this.sortName = sort.key;
        this.sortValue = sort.value;
        this.sortsearch();
    }

    listOfDisplayData: Array<any> = [
        ...this._dataSet
    ];
    sortsearch() {
        setTimeout(() => {
            this.listOfDisplayData = []
            this.currentTotal = 0
        }, 10);
        const that = this
        const filterFunc = (item: any) => {
            return (that.searchState.length ? that.searchState.some(state => item['状态'] && (item['状态'].indexOf(state) !== -1)) : true);
        };
        const data = that._dataSet.filter((item: any) => filterFunc(item));
        if (that.sortName && that.sortValue) {
            setTimeout(() => {
                let tempsortlist = data.sort((a:any, b:any) =>
                    that.sortValue === 'ascend'
                        ? a[that.sortName] > b[that.sortName]
                            ? 1
                            : -1
                        : b[that.sortName] > a[that.sortName]
                            ? 1
                            : -1
                );
                let tempsortlist1 = [] // 值为空
                let tempsortlist2 = []
                for (let tems of tempsortlist){
                    if(!tems[that.sortName]){
                        tempsortlist1.push(tems)
                    }else{
                        tempsortlist2.push(tems)
                    }
                }
                that.listOfDisplayData = tempsortlist2.concat(tempsortlist1)
                that.currentTotal = tempsortlist.length
                that.loadingData = false
            }, 10);
        } else {
            setTimeout(() => {
                that.listOfDisplayData = data
                that.currentTotal = data.length
                that.loadingData = false
            }, 10);
        }
    }
    showModal = () => {
        this.isVisible = true;
    }

    handleOk = (e:any) => {
        this.isVisible = false;
        this.exportLoading = true
    }

    handleCancel = (e:any) => {
        this.isVisible = false;
    }
    getStateColor(state:any) {
        console.log(state)
        if (state == '运行中') {
            return 'green'
        } else if (state == '已关机') {
            return "red"
        } else {
            return "yellow"
        }
    }
    ngOnInit() {
        setTimeout(() => {
            toastr.options = {
                closeButton: true,
                debug: false,
                progressBar: true,
                positionClass: "toast-center-center",
                onclick: null,
                showDuration: "300",
                hideDuration: "1000",
                timeOut: "2000",
                extendedTimeOut: "1000",
                showEasing: "swing",
                hideEasing: "linear",
                showMethod: "fadeIn",
                hideMethod: "fadeOut"
            };
        }, 10);
        this.pageHeight = document.documentElement.clientHeight - 110
        this.route.queryParams.subscribe((item: any) => {
            this.keyword = item.keywords
            this.queryES()
        })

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
        this.listOfDisplayData = []
        this.currentTotal = 0
       
    }
    ngAfterViewInit() {
        this.setScrollTop()
        Observable.fromEvent(window, 'resize')
        .debounceTime(100) // 以免频繁处理
        .subscribe((event) => {
            // 这里处理页面变化时的操作
            this.setScrollTop()
        });
    }
    setScrollTop(){
        if($("#scrollTop").width() > 900){
            $("#scrollTop").css("overflow","hidden");
        }else{
            $("#scrollTop").css("overflow-x","scroll");
        }
    }
    // 全局搜索查询
    queryES() {
        const that = this
        that.loadingData = true
        that._dataSet = []
        that.listOfDisplayData = []
        that.currentTotal = 0
        that.isAll = false
        that._allChecked = false
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "es/globalResourcesSearch.do",
            data: { keyword: this.keyword },
            success: function (data: any) {
                if (data.code == "000000") {
                    setTimeout(() => {
                        that._dataSet = data.data.resultSet
                        that.listOfDisplayData = data.data.resultSet
                        this.currentTotal = data.data.resultSet.length
                        that.loadingData = false
                        that._allChecked = false
                        that.isAll = false
                        that.total = data.data.resultCount
                    }, 10);
                } else {
                    that.loadingData = false
                    that.total = 0
                }
            },
            dataType: "json"
        });
    }
    getList() {
        const that = this
        that.loadingData = true
        that._dataSet = []
        that.listOfDisplayData = []
        that.currentTotal = 0
        that._allChecked = false
        that.total = 0
        that.isAll = false
        that.searchState = []
        that.stateList = [
            { text: '运行中', value: '运行中' },
            { text: '已关机', value: '已关机' },
            { text: '已下架', value: '已下架' }
        ];
        $.ajax({
            type: "POST",
            xhrFields: { withCredentials: true },
            url: config.webServer + "es/resourceSearch.do",
            data: this.validateForm.value,
            success: function (data: any) {
                if (data.code == "000000") {
                    if(data.data&&JSON.stringify(data.data)!='{}'){
                        setTimeout(() => {
                            that._dataSet = data.data.resultSet
                            that.listOfDisplayData = data.data.resultSet
                            that.currentTotal = data.data.resultSet.length
                            that.loadingData = false
                            that._allChecked = false
                            that.isAll = false
                            that.total = data.data.resultCount
                        }, 10);
                    }else{
                           that.loadingData = false
                    }
                } else {
                    that.loadingData = false
                    toastr["warning"](data.message);
                }
            },
            dataType: "json"
        });
    }

    search() {
        this.getList()
    }
    isAll: boolean = false
    seleceAllPage() {
        this.isAll = !this.isAll
        this._allChecked = this.isAll
        this.listOfDisplayData.forEach(data => data.checked = this.isAll);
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
        let url = 'instance/resourceQueryInstance.do?moduleID=83' + '&pageSize=99999&pageNum=1&instanceID=' + row['实例ID'];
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
        let tempins = await this.getInsRela('83', row['实例ID'], row['是否为虚拟机']);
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
        return {
            'max-width': 'fit-content'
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
    getInsRela(moduleID: string, insID: string, isVir: string) {
        return new Promise((resolve) => {
            let url = 'instance/resourceGetRelationshipedInstance.do?moduleID=' + moduleID + '&instanceID=' + insID + '&isVirtual=' + isVir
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
                title: [that.title, 'text-align: center;font-size: 18px;font-weight: 600;'],
                content: $(`#${row['实例ID']}`),
                area: ['1150px', '650px'],
                shade: 0,
                maxmin: false,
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