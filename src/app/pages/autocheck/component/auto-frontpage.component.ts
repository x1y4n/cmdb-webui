import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { AutoService } from '../auto-service.service'
declare var toastr: any;
declare var $: any;
declare var swal: any
@Component({
    selector: 'auto-frontpage',
    templateUrl: './../view/auto-frontpage.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoFrontPageComponent implements OnInit {

    //任务列表
    allTaskList: Array<any> = []

    //表格全选
    allCheck: boolean = false

    constructor(private route: ActivatedRoute, private router: Router, private cmdbService: CmdbService, private autoService: AutoService) {

    }

    ngOnInit() {
        this.getAllTask()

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


    //首页任务列表
    getAllTask() {
        let url = 'autoFindInstance/queryAutoFindinfo.do?'
        let param = 'findName=' + ''
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                for (let datas of data.data) {
                    datas.select = false
                }
                this.allTaskList = data.data
            }
        })
    }

    // 点击任务表格行显示任务详情
    showDetail(data: any) {
        this.router.navigate(['auto-inside-detail', data.findInstanceID], { relativeTo: this.route.parent })
        this.autoService.setTaskInfo(data)
    }

    //全选
    checkRow() {
        if (this.allCheck) {
            for (let task of this.allTaskList) {
                task.select = true
            }
        } else {
            for (let task of this.allTaskList) {
                task.select = false
            }
        }
    }

    //删除任务
    delectTasks() {
        let arr: Array<any> = []
        for (let task of this.allTaskList) {
            if (task.select) {
                arr.push(task.findInstanceID)
            }
        }
        if (arr.length == 0) {
            toastr["warning"]("请选择要删除的任务", "提示：");
            return
        }
        let curThis = this
        swal({
            title: '确定删除选中任务吗？',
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
                    let url = 'autoFindInstance/changeAutoFindState.do?findInstanceID=' + arr.toString() + '&state=3'
                    curThis.cmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data["code"] == "000000") {
                            swal("删除成功", "", "success");
                            curThis.getAllTask()
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    });
                } else {
                    return
                }
            });
    }

    //启停任务
    start(id: number) {
        let url = 'autoFindInstance/changeAutoFindState.do?findInstanceID=' + id + '&state=2'
        this.cmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                swal("启动任务成功", "", "success")
                this.getAllTask()
            } else {
                swal("启动任务失败", data['message'], "error")
            }
        })
    }

    stop(id: number) {
        let url = 'autoFindInstance/changeAutoFindState.do?findInstanceID=' + id + '&state=0'
        this.cmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                swal("停止任务成功", "", "success")
                this.getAllTask()
            } else {
                swal("停止任务失败", data['message'], "error")
            }
        })
    }

}
