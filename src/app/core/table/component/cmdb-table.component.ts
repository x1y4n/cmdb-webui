import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
import { MultiselectComponent } from '../../../core/multiselect/component/multiselect.compontent'
declare var $: any;
declare var toastr: any;
declare var config: any;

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

    //高级搜索input
    showSel: boolean = false

    //高级搜索数据
    selData: object = {}
    //关键字搜索
    keywords: string = ''
    //认领1 未认领0
    maintain: string = '0'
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
    //选中的认领id
    selmtID: Array<any> = []
    //所属维护组为多个时
    mainMGroup: Array<any> = []
    //显示隐藏的div
    mainMDiv: boolean = false

    //表头
    @Input()
    allRow: Array<any> = []
    //表格数据
    @Input()
    data: Array<any> = []



    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {

    }
    ngOnChanges(changes: SimpleChanges) {
        if ((changes['tabInfo'] != null) && (changes['tabInfo'].currentValue != changes['tabInfo'].previousValue)) {
            this.maintain = '0'
            this.keywords = ''
            this.showSel = false
            this.selData = {}
            this.selName = []
            this.data = []
            this.mainMDiv = false
            this.selmtID = []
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

    }

    //根据表头查数据 0-查询数据
    getSelData(event: any) {
        //写默认显示的表头

        console.log(event)
        this.selName = event
        let params = {
            flag: 0,
            datas: event
        }
        this.selTitChange.emit(params)
    }

    showDetails(row: any) {
        this.showDetail.emit(row)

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
                // console.log(this.selData + '3333333333333333333333333333')
            }
        }
    }
    //高级搜索查询 1-查询
    select() {
        console.log(this.selData)
        let params = {
            flag: 1,
            datas: this.selData
        }
        this.selTitChange.emit(params)
    }
    //认领过滤
    maintainChange() {
        this.maintChange.emit(this.maintain)
    }

    //认领选中的row
    checkRow(instanceID: any) {
        console.log(instanceID)
        this.selmtIDs(instanceID)

    }
    //获取认领id arr
    selmtIDs(id: string) {
        if (this.selmtID != []) {
            for (let i = 0; i < this.selmtID.length; i++) {
                //遍历检查
                if (this.selmtID[i] == id) {
                    this.selmtID.splice(i, 1)
                    console.log(this.selmtID)
                    return
                } else {
                    continue
                }
            }
            this.selmtID.push(id)
        } else {
            this.selmtID.push(id)
        }
        console.log(this.selmtID)
    }
    //点击认领
    setMaintainGroup() {
        let curThis = this
        document.addEventListener("click", function () {
            curThis.mainMDiv = false
        });
        if (!this.selmtID || this.selmtID.length == 0) {
            toastr["warning"]('请勾选需要认领的实例', '提示：');
            return
        }
        let url = 'warehouse/setMaintainGroup.do?'
        let params = 'instanceID=' + this.selmtID
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]('认领成功', '提示：');
                this.selmtID = []
                //提醒父组件重新发请求获取数据
                this.uploadFlag.emit(Math.random())
            } else if (data['code'] == '000002') {
                //如果该人属于多个维护组 发请求得到该人所属组信息供选择
                //先显示隐藏的div
                this.mainMDiv = true
                toastr["warning"](data['message'], '提示：');
                let url2 = 'maintainGroupMember/getMaintainGroup.do'
                this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
                    if (data['code'] == '000000') {
                        this.mainMGroup = data['data']
                    }
                })
            } else {
                toastr["error"](data['message'], "提示：");
                $('#detailTable').find($('input[type=checkbox]')).prop('checked', false)
                this.selmtID = []
            }
        })
    }

    //选择所属的维护圈子
    chooseGroup(id: string) {
        let url = 'warehouse/setMaintainGroup.do?maintainGroupID=' + id
        let params = 'instanceID=' + this.selmtID
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]('认领成功', '提示：');
                //提醒父组件重新发请求获取数据
                this.mainMDiv = false
                this.uploadFlag.emit(Math.random())
                this.selmtID = []

            } else {
                toastr["error"](data['message'], "提示：");
                $('#detailTable').find($('input[type=checkbox]')).prop('checked', false)
                this.selmtID = []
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
        window.open(config.webServer+url);
        // this.CmdbService.getFileByFullUrl(url)
        //     .subscribe(Response => {
        //         if (Response['code'] == undefined) {
        //             var blob = new Blob([Response], { type: "application/vnd.ms-excel;charset=utf-8" });
        //             var objectUrl = URL.createObjectURL(blob);
        //             window.open(objectUrl)
        //         } else {
        //             toastr["error"](Response['message'], "下载模板提示：");
        //         }
        //     })
    }

    //导入 
    importModule(flag: boolean, event: any) {
        this.upFile = flag
        this.fileList = event.target.files
        console.log(this.fileList)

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
                toastr["success"]("上传成功", "提示：");
                this.upFile = false
                this.uploadDiv = false
            } else {
                toastr["error"](data['message'], "提示：");

                // $('#closeUpload').click()
            }
        })


    }

}