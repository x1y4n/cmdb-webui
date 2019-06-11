import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { Observable } from 'rxjs/Observable';
declare var $: any;
declare var swal: any;
declare var toastr: any;
@Component({
    selector: 'cmdb-icon-nav',
    templateUrl: './../view/cmdb-icon-nav.component.html',
    styleUrls: ['./style.css']
})
export class CmdbIconNavComponent implements OnInit {

    //获取所有icon
    allIcon: Array<any>


    //新建组名
    name: string = ''

    //第一个id
    firstGroupID: any;

    //选中组id
    selectID: string = ''

    //tab信息发送给父
    @Output()
    tabChange: EventEmitter<any> = new EventEmitter<any>()

    //接收父变动icon标志
    @Input()
    iconInfo: Object = {}

    //自适应页面高度
    pageHeight: number

    //编辑组id
    editID: string = ''


    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {
    }
    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 85

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                // console.log('ddd' + document.documentElement.clientHeight );
                this.pageHeight = document.documentElement.clientHeight - 85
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


    //icon变动刷新nav
    ngOnChanges() {
        this.getAllIcon()
    }

    //获取所有图标组及图标
    getAllIcon() {
        if (this.selectID == undefined || this.selectID == '') {
            let url = 'moduleImage/getModuleImageList.do?imageName=' + ''
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allIcon = data['data']
                    this.firstGroupID = this.allIcon[0]['imageGroupID']
                    this.tabClick(this.firstGroupID)
                    this.selectID = this.firstGroupID
                }
            })
        } else {
            let url = 'moduleImage/getModuleImageList.do?'
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allIcon = data['data']
                    this.tabClick(this.iconInfo['tabInfo'])
                }
            })
        }
    }



    //点击切换tab发送给父
    tabClick(tabInfo: string) {
        this.tabChange.emit(tabInfo)
        this.selectID = tabInfo
    }




    //保存新icon组
    saveIconGounp(ind: number) {
        if (this.name == '' || this.name == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.name))) {
            toastr["warning"]("请输入正确的图标组名", "图标组");

        } else if (ind == 1) {
            //新建组
            let url = 'moduleImage/addModuleImageGroup.do'
            let param = 'imageGroupName=' + this.name
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    $('#newIconGounp').modal('hide')
                    swal("保存成功", "", "success");
                    this.getAllIcon()
                    this.tabClick(this.iconInfo['tabInfo'])
                    this.name = ''
                } else {
                    $('#newIconGounp').modal('hide')
                    swal("保存失败", data.message, "error")
                    this.name = ''
                }
            })
        } else {
            //更新组名
            let url = 'moduleImage/updateModuleImageGroupName.do?'
            let param = 'imageGroupID=' + this.editID + '&imageGroupName=' + this.name
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    $('#editIconGounp').modal('hide')
                    swal("保存成功", "", "success");
                    this.getAllIcon()
                    this.tabClick(this.iconInfo['tabInfo'])
                    this.name = ''
                    this.editID = ''
                } else {
                    $('#editIconGounp').modal('hide')
                    swal("保存失败", data.message, "error")
                    this.name = ''
                    this.editID = ''
                }
            })
        }
    }

    //删除icon组
    delIconName(id: string) {
        let curThis = this
        swal({
            title: '确定删除此图标组吗？',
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
                    let url = 'moduleImage/delModuleImageGroup.do?imageGroupID=' + id
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除成功", "", "success");
                            curThis.getAllIcon()
                            curThis.tabClick(this.iconInfo['tabInfo'])
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }

    //新建组
    newIconName() {
        this.name = ''
        this.editID = ''
        $('#newIconGounp').modal('show');
    }

    //编辑组名
    editIconName(id: string, name: string) {
        this.editID = id
        this.name = name
        $('#editIconGounp').modal('show');
    }
}