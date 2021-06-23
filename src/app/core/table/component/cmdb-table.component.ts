import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, SafeResourceUrl, DomSanitizer, SafeUrl, SafeStyle } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
declare var $: any;
declare var toastr: any;
declare var config: any;
declare var swal: any;

@Component({
    selector: 'cmdb-table',
    templateUrl: './../view/cmdb-table.component.html',
    styleUrls: ['./style.css']
})
export class CmdbTableComponent implements OnInit {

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
    upFile: boolean = false
    //显示文件上传框
    uploadDiv: boolean = false

    //表头
    selName: Array<any> = []

    //接受传递来的id
    @Input()
    tabInfo: string
    // 模型名字
    @Input() curModuleName: string = ''

    @Input() isUseable: boolean

    //高级搜索input
    showSel: boolean = false

    //高级搜索数据
    selData: Object = {}
    //关键字搜索
    keywords: string = ''
    //认领1 未认领0
    maintain: string = "-1"
    //认领选中的表格行id
    instanceID: any

    //选中row发给父id
    @Output()
    showDetail: EventEmitter<any> = new EventEmitter<any>()
    //输入keyword传给父
    @Output()
    keyChange: EventEmitter<any> = new EventEmitter<any>()
    //选中表头传给父
    @Output()
    selTitChange: EventEmitter<any> = new EventEmitter<any>()
    //选中认领状态传给父
    @Output()
    maintChange: EventEmitter<any> = new EventEmitter<any>()
    //上传完后发送标记给父刷新table
    @Output()
    uploadFlag: EventEmitter<any> = new EventEmitter<any>()
    // 排序方式传给父
    @Output()
    filterChange: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    maintainToStroe: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    anySelect: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    relationID: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    exportList: any = new EventEmitter()
    keyword: string = ''

    //选中的认领id
    selmtID: Array<any> = []
    //所属维护组为多个时
    mainMGroup: Array<any> = []
    //所选维护组id
    selMainID: string = ''
    //显示隐藏的div
    mainMDiv: boolean = false

    //表头
    @Input()
    allRow: Array<any> = []
    //表格数据
    @Input()
    data: Array<any> = []

    //控制加载列表旋转时间
    @Input()
    loadingList: number

    //全选
    allCheck: boolean = false

    //排序图标
    ruleIcon: any = {}

    isOpenAppSys: boolean = false;

    //二维码图片预览
    imageBase64: any


    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }

    //页面的高度自适应
    pageHeight: number;
    ngOnInit() {
      this.pageHeight = document.documentElement.clientHeight;
      Observable.fromEvent(window, "resize")
        .debounceTime(100) // 以免频繁处理
        .subscribe((event) => {
          // 这里处理页面变化时的操作
          this.pageHeight = document.documentElement.clientHeight;
        });
        // if(!this.showSel) {
        //     this.showSel = true;
        //     this.multiSelect()
        // }
    }

    getStyle(name: string) {
        if (name === '名称' || name === '机柜编号') {
            return {
                'max-width': 'fit-content'
            }
        } else {
            return {
                'max-width': '100px'
            }
        }
    }

    judgeIsarray(temp:any){
        return Array.isArray(temp)
    }

    getTip(temp: any){
        let r = ''
        for(let i of temp){
            r = r + i['名称'] + ','
        }
        return r
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['allRow']) {
            this.maintain = "-1"
        }
        if ((changes['tabInfo'] != null) && (changes['tabInfo'].currentValue != changes['tabInfo'].previousValue)) {
            this.maintain = "-1"
            this.keywords = ''
            this.showSel = false
            this.selData = {}
            this.selName = []
            this.data = []
            this.mainMDiv = false
            this.selmtID = []
            this.relationshipModule = "999999"
            this.relationID.emit("999999")
            this.selFilter['name'] = ''
            // this.anySelect.emit(false)
            this.getModuleRalationshipList()
            let keys = Object.keys(this.ruleIcon)
            for (let key of keys) {
                this.ruleIcon[key] = 'asc'
            }
        }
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
        $('#detailTable').find($('input[type=checkbox]')).prop('checked', false)
        this.allCheck = false;

    }

    //根据表头查数据 0-查询数据
    getSelData(event: Array<any>) {
        console.log("kkkk=====")
        //写默认显示的表头 不可以移除名称 一定是第一个是名称
        if (event.indexOf('名称') == -1) {
            //不存在名称了
            this.selName = this.selName.concat('名称', ...event)
        } else {
            //存在名称移到第一位
            let index = event.indexOf('名称')
            event.splice(index, 1)
            event.splice(0, 0, '名称')
            this.selName = event
        }
        //写默认显示的表头 不可以移除标签 一定是第二个是标签
        if (event.indexOf('标签') == -1) {
            //不存在标签了
            event.splice(1, 0, '标签')
            this.selName = event
        } else {
            //存在标签移到第一位
            let index = event.indexOf('标签')
            event.splice(index, 1)
            event.splice(1, 0, '标签')
            this.selName = event
        }
        // if (event.indexOf('CICode') == -1) {
        //     //不存在标签了
        //     event.splice(2, 0, 'CICode')
        //     this.selName = event
        // } else {
        //     //存在标签移到第一位
        //     let index = event.indexOf('CICode')
        //     event.splice(index, 1)
        //     event.splice(2, 0, 'CICode')
        //     this.selName = event
        // }
        //排序图标 asc ||desc
        let ruleName = []
        let iconObj = this.ruleIcon
        for (let k in this.ruleIcon) {
            ruleName.push(k)
        }
        this.ruleIcon = {}
        for (let name of this.selName) {
            if (ruleName.indexOf(name) == -1) {
                this.ruleIcon[name] = 'asc'
            } else {
                this.ruleIcon[name] = iconObj[name]
            }
        }
        // let params = {
        //     flag: 0,
        //     datas: event
        // }
        // this.multiSelect()
        for (let name of this.selName) {
            this.selData[name] = ''
        }
        let params = {
            flag: 1,
            datas: this.selData
        }
        this.selTitChange.emit(params)
    }

    showDetails(row: any) {
        row["isUsable"] = this.maintain;
        this.showDetail.emit(row)

    }

    // asc desc排序
    // hover显示
    showFilter: string = ''
    selFilter: any = {}
    filterTh(name: string) {
        this.ruleIcon[name] == 'asc' ? this.ruleIcon[name] = 'desc' : this.ruleIcon[name] = 'asc'
        this.selFilter = {
            name: name,
            filter: this.ruleIcon[name]
        }
        this.filterChange.emit(this.selFilter)
        let keys = Object.keys(this.ruleIcon)
        for (let key of keys) {
            if (key != name) {
                this.ruleIcon[key] = 'asc'
            }
        }
    }
    showFilterIcon(sel: string) {
        this.showFilter = sel
    }

    //关键字搜索
    sinSelect() {
        this.keyChange.emit(this.keywords)
    }
    //高级搜索
    multiSelect() {
        if (this.showSel == false) {
            this.showSel = true
            for (let name of this.selName) {
                this.selData[name] = ''
            }

        } else {
            this.showSel = false
            for (let name of this.selName) {
                this.selData[name] = ''
                let params = {
                    flag: 1,
                    datas: this.selData
                }
                this.selTitChange.emit(params)
            }
        }
    }
    //高级搜索查询 1-查询
    select() {
        let params = {
            flag: 1,
            datas: this.selData
        }
        this.selTitChange.emit(params)
    }
    //认领过滤 切换认领状态时清空认领id数组的数据
    maintainChange() {
        this.allCheck = false;
        this.selmtID = [];
        this.anySelect.emit(false)
        this.maintChange.emit(this.maintain);
    }

    //全选
    selectAll() {
        if (this.allCheck) {
            for (let datas of this.data) {
                datas.select = true
                this.anySelect.emit(true)
            }
        } else {
            for (let datas of this.data) {
                datas.select = false
                this.anySelect.emit(false)
            }
        }
    }

    changeSel() {
        for (let data of this.data) {
            if (data.select) {
                this.anySelect.emit(true)
                return
            }
        }
        this.anySelect.emit(false)
    }

    //点击认领
    setMaintainGroup() {
        this.selmtID = []
        let arr: Array<any> = []
        for (let datas of this.data) {
            if (datas.select) {
                arr.push(datas.InstanceID)
            }
        }
        this.selmtID = arr
        let curThis = this
        // document.addEventListener("click", function () {
        //     $('#maintain').modal('hide')
        // });
        if (this.selmtID.length == 0) {
            toastr["warning"]('请勾选需要认领的CI', '提示：');
            return
        }

        $('#maintain').modal('show')
        let url2 = 'maintainGroupMember/getMaintainGroup.do?keyword=' + this.keyword
        this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
            if (data['code'] == '000000') {
                this.mainMGroup = data['data']
            } else {
                swal("认领失败", data.message, "error")
            }
        })
    }

    //点击打印
    printQRCode() {
        let params: Array<any> = []
        for (let datas of this.data) {
            if (datas.select) {
                let param: any = {}
                param['ciCode'] = datas.CICode
                param['ModuleName'] = datas.ModuleName
                if (this.curModuleName == '机柜') {
                    param['名称'] = datas.名称
                } else {
                    param['产品序列号'] = datas.产品序列号
                }
                params.push(param)
            }
        }
        let curThis = this
        if (this.data.length == 0) {
            toastr["warning"]('请勾选需要打印的CI', '提示：');
            return
        }
        let url = 'warehouse/batchPrintQRCode.do?param=' + JSON.stringify(params)
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                // $('#printOverview').modal('show')
                swal("打印成功", data.message, "success")
            } else {
                swal("打印失败", data.message, "error")
            }
        })
    }
    //打印预览
    printOverview() {
        let params: Array<any> = []
        for (let datas of this.data) {
            if (datas.select) {
                let param: any = {}
                param['ciCode'] = datas.CICode
                param['ModuleName'] = datas.ModuleName
                param['名称'] = datas.名称
                params.push(param)
            }
        }
        if (params.length == 0) {
            toastr["warning"]('请勾选需要预览的CI', '提示：');
            return
        }
        if (params.length > 1) {
            toastr["warning"]('请选择单个CI预览', '提示：');
            return
        }
        let url = 'warehouse/queryQRCode.do?ciCode=' + params[0].ciCode
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                $('#printOverview').modal('show')
                console.info(this.sanitizer.bypassSecurityTrustUrl("data:image/png;base64," + data['data']))
                this.imageBase64 = this.sanitizer.bypassSecurityTrustHtml('<img style="width:100%;height:100%" src="data:image/png;base64,' + data['data'] + '" alt=""/>')
                // this.imageBase64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIwAAACMAQAAAACGu3yTAAAA3UlEQVR42s2WMRLDIAwERaVn8FMwP+UJKVVxkUTixE4tTRjGw6wLC3F3hnAfD8pHi2x0qQdPW3E8Yv3wbFQHZgdWBprEhpY9qWUh3fZAKmqMn7rikDeaoUd77X0YcjE1q+OqrzC0XWIv+OqhMLRcuEWowzpeMhAV4CBD5QyFSAQhq0BIPaNrb3QsMjGJ+hMD8FxIQK4hDwWyGY5eYuLd5W99RaHTMJpELqx45KGgR6s7H1KRgT5R2y2PklBz26z3LzMBdVcwbnVFob2a26UrAW0xkV5EbNsd4egfrndPerWn/J+wYKkAAAAASUVORK5CYII='
            } else {
                swal("预览失败", data.message, "error")
            }
        })
    }

    /**
     * 批量错误反馈
     */
     // 批量选中数据传给父组件
    @Output() checkedDataChange: EventEmitter<any> = new EventEmitter<any>()
    checkedData: Array<any> = [];
    batchErrorFeedBack() {
      this.checkedData = []
      this.data.forEach(ele => {
        if(ele.select) this.checkedData.push(ele)
      })
      if(this.checkedData.length === 0) return toastr['warning']("请选择机器");
      this.checkedDataChange.emit(this.checkedData)
    }

    appSystemID: number;
    chooseMaintain(id: number, maintainID: string) {
        // alert(id)
        this.appSystemID = id
        this.selMainID = maintainID
    }

    //选择所属的维护圈子
    chooseGroup(id: string) {
        this.selMainID = id;
        this.isOpenAppSys = !this.isOpenAppSys;
    }

    isSaving: boolean = false
    //保存所属的维护圈
    saveGroup() {
        this.isSaving = true
            let url = 'warehouse/setMaintainGroup.do?maintainGroupID=' + this.selMainID + '&appSystemID=' + this.appSystemID
            let params = 'instanceID=' + this.selmtID
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data['code'] == '000000') {
                    $('#maintain').modal('hide')
                    swal("认领成功", "", "success");
                    //提醒父组件重新发请求获取数据
                    this.uploadFlag.emit(Math.random())
                    this.selmtID = []
                    this.selMainID = ''
                    setTimeout(() => {
                        this.isSaving = false
                    }, 2000);
                } else {
                    swal("认领失败", data.message, "error");
                    setTimeout(() => {
                        this.isSaving = false
                    }, 2000);
                }
            })

    }

    upload() {
        if (this.uploadDiv) {
            this.uploadDiv = false
        } else {
            this.uploadDiv = true //显示
        }
    }
    //下载模板
    downLoadSimple() {
        let url = 'instance/downloadInstanceTemplate.do?moduleID=' + this.tabInfo
        window.open(config.webServer + url);
    }

    //导入 
    importModule(flag: boolean, event: any) {
        this.upFile = flag
        this.fileList = event.target.files


    }
    //取消上传
    disUploadBtn() {
        this.upFile = false
        this.uploadDiv = false
        // let filelist: Array<any> = this.fileList
        // filelist.length = 0
        // this.fileList.length = 0
    }
    //定义事件，上传文件     
    uploadfile() {
        let file: File = this.fileList[0];
        let formData = new FormData();
        formData.append('file', file, file.name);


        // 开始上传     

        let url = 'instance/importInstance.do?moduleID=' + this.tabInfo
        this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
            if (data['code'] == '000000') {
                //提醒父组件重新发请求获取数据
                this.uploadFlag.emit(Math.random())
                swal("上传成功", "", "success");
                this.upFile = false
                this.uploadDiv = false
            } else {
                swal("上传失败", data.message, "error");

                // $('#closeUpload').click()
            }
        })


    }

    // sechIns(event: any) {
    //     if (event.keyCode == '8' && this.keywords == '') {
    //         this.keyChange.emit(this.keywords)
    //     }
    // }

    rowInstanceID: number = -1000;
    showRelationAttr(info: any) {
        // console.log(info.instanceID)
        this.rowInstanceID = info.InstanceID;
        if (info.ModuleID == 82 || info.ModuleID == 83) {
            this.getRelationship(info.ModuleID, info.ModuleInstanceID)
        }
    }

    hideRelationAttr() {
        this.rowInstanceID = -1000
    }

    getRelationship(moduleID: number, instanceID: number) {
        let url = "instance/getRelationshipedInstance.do?moduleID=" + moduleID + "&instanceID=" + instanceID
        this.CmdbService.getDataByFullUrl(url).subscribe(() => {
            // if (data['code'] == '000000') {
            //     // console.log(data.data)
            // } else {

            // }
        })
    }

    relationshipModuleList: any = [];
    relationshipModule: string = "999999"
    getModuleRalationshipList() {
        if (this.tabInfo) {
            let url = "ralationship/getModuleRalationshipList.do?selectedModuleID=" + this.tabInfo
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.relationshipModuleList = data.data
                    for(let temp of data.data){
                        if(temp.ralationshipModule == "IP"){
                            this.relationshipModule = temp.ralationshipID
                            this.relationID.emit(temp.ralationshipID)
                        }
                    }
                }
            })
        }
    }

    relationshipName() {
        this.relationID.emit(this.relationshipModule)

    }

    //导出实例
    exportInstance() {
        this.exportList.emit(true)
    }


}