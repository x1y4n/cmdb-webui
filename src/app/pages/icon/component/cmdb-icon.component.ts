import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare var config: any;
declare var $: any;
declare var toastr: any;
declare var swal: any;


@Component({
    selector: 'cmdb-icon',
    templateUrl: './../view/cmdb-icon.component.html',
    styleUrls: ['./style.css']
})
export class CmdbIconComponent implements OnInit {

    uploader: FileUploader = new FileUploader({
        url: "moduleImage/addModuleImage.do",
        method: "POST",
        allowedFileType: ['png', 'svg', 'gif', 'jpeg', 'jpg', 'bmp'],
        removeAfterUpload: true,
        isHTML5: false,
        autoUpload: false
    });
    fileList: FileList
    //显示图标上传btn
    upIcon: boolean = false
    //验证上传图标类型
    checkIconType: boolean = false

    //新建图标名
    iconName: string

    //接收父传递的tab和关键字结果
    @Input()
    tabInfo: any

    webServer: any = config.webServer

    //页面的高度自适应
    pageHeight: number
    tabHeight: number


    //图片信息
    allIcon: Array<any>
    //为了方便组内信息单独拎出来
    iconInUnit: Array<any>


    //hover显示垃圾桶
    showDeleteID: string = ''

    //图片改动后发送给父
    @Output()
    iconChange: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {
        this.getAllIcon()

    }

    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 105
        this.tabHeight = document.documentElement.clientHeight - 145

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 105
                this.tabHeight = document.documentElement.clientHeight - 145
                // console.log(this.pageHeight);
            });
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
    }

    //nav改变传递moduleID显示相应模型数据
    ngOnChanges() {
        $('.searBar').innerHTML = ''
        this.getAllIcon()
        if (this.tabInfo == '' || this.tabInfo == undefined) {
            return
        } else {
            for (let i in this.allIcon) {
                if (this.allIcon[i]['imageGroupID'] == this.tabInfo) {
                    this.iconInUnit = this.allIcon[i]['Children']
                }
            }
        }
    }

    showNewIconUpload(){
        $('#newIconUpload').modal('show');
    }
    //获取所有图标组及图标 
    getAllIcon(keyword?: string) {
        if (keyword && keyword != undefined) {
            let url = 'moduleImage/getModuleImageList.do?imageGroupID=' + this.tabInfo
            let param = 'imageName=' + keyword
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    this.iconInUnit = data['data'][0]['Children']
                    if (data['data'][0]['Children'] == [] || !data['data'][0]['Children'] || data['data'][0]['Children'] == '') {
                        toastr["warning"]('没有符合条件的图标', "图标");
                    }
                }
            })
        } else {
            let url = 'moduleImage/getModuleImageList.do?imageName=' + '' + '&imageGroupID=' + this.tabInfo
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allIcon = data['data']
                    this.iconInUnit = this.allIcon[0]['Children']
                }
            })
        }
    }

    //搜索清空自动请求数据
    getKeyword(keyword: string) {
        if (keyword == '' && keyword === undefined) {
            this.getAllIcon()
        }
    }
    //上传icon
    importModule(flag: boolean, event: any) {

        this.upIcon = flag
        this.fileList = event.target.files
        //先判断是否类型正确
        if (this.fileList[0].type != 'image/jpeg' && this.fileList[0].type != 'image/jpg' && this.fileList[0].type != 'image/bmp' && this.fileList[0].type != 'image/png' && this.fileList[0].type != 'image/svg' && this.fileList[0].type != 'image/gif') {
            this.checkIconType = false
        } else {
            this.checkIconType = true
        }
        console.log(this.fileList)
    }
    //隐藏上传btn
    disUploadBtn(flag: boolean) {

        this.upIcon = flag
    }

    // 定义事件，上传图标     
    uploadIcon() {
        if (this.iconName == '' || this.iconName == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.iconName))) {
            toastr["warning"]("请输入正确的图标名", "图标");

        } else if (!this.checkIconType) {
            toastr["warning"]("请上传正确的图标类型", "图标");
        } else {
            let file: File = this.fileList[0];
            let formData = new FormData();
            formData.append('imageFile', file, file.name);
            formData.append('imageName', this.iconName)
            formData.append('imageGroupID', this.tabInfo)



            // 开始上传     

            let url = 'moduleImage/addModuleImage.do'
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
                if (data['code'] == '000000') {
                    $('#newIconUpload').modal('hide')
                    swal("上传成功", "", "success");
                    this.getAllIcon()
                    this.iconName = ''
                    this.upIcon = false
                    this.checkIconType = false
                    $('#closeUpIcon').click()
                    let change = {
                        tabInfo: this.tabInfo,
                        flag: Math.random()
                    }
                    this.iconChange.emit(change)
                } else {
                    $('#newIconUpload').modal('hide')
                    swal("上传失败", data.message, "error")
                    this.iconName = ''
                    $('#closeUpIcon').click()
                    this.checkIconType = false
                    this.upIcon = false
                }
            })
        }
    }

    //删除单个图标
    delIcon(id: string) {
        let curThis = this
        swal({
            title: '确定删除此图标吗？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'moduleImage/delModuleImage.do?imageID=' + id
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除成功", "", "success");
                            curThis.getAllIcon()
                            let change = {
                                tabInfo: curThis.tabInfo,
                                flag: Math.random()
                            }
                            curThis.iconChange.emit(change)
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }

}