import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbAuthorityTableComponent } from '../../../core/table/component/cmdb-authority-table.component'
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var toastr: any;
declare var $: any
@Component({
    selector: 'cmdb-authority-sys',
    templateUrl: './../view/cmdb-authority-sys.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbAuthoritySysComponent implements OnChanges {

    //显示tab内页
    @Input()
    show: string = '1'

    //父传入当前组织id
    @Input()
    selectOrgID: string = ''
    //父传入当前组织下用户  传给table
    @Input()
    userInOrg: Array<any> = []

    //是否显示操作 传给子table
    doShow: boolean = true

    //组织管理table信息
    thData: Array<any> = [{
        name: '用户名称',
        value: 'loginname'
    }, {
        name: '姓名',
        value: 'username'
    }, {
        name: '性别',
        value: 'sex'
    }, {
        name: '手机',
        value: 'mobile'
    }, {
        name: '地址',
        value: 'address'
    }, {
        name: '邮箱',
        value: 'email'
    }, {
        name: '备注',
        value: 'comment'
    }]
    //表格内信息
    tableData: Array<any> = []

    //新建or编辑状态 数据
    state: string = ''
    newOrEditData: any = {}


    //页面高度
    pageHeight: string
    tabHeight: number

    constructor(private CmdbService: CmdbService) {

    }
    ngOnInit() {
        // 页面监听
        this.tabHeight = document.documentElement.clientHeight - 135

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = (document.documentElement.clientHeight - 80) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 135
                console.log(this.pageHeight);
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
        this.getTableData()
    }
    ngOnChanges() {

    }

    //获取组织表格数据
    getTableData() {
        let url = 'user/getUserByOrgID.do?organizationID=' + this.selectOrgID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.tableData = data.data
            }
        })
    }

    //新建人员1 编辑
    newOrEditRole(data: any, ind?: number) {
        if (ind && ind == 1) {
            this.state = '新建'
            this.newOrEditData = {
                "address": "",
                "comment": "",
                "email": "",
                "loginname": "",
                "mobile": "",
                "password": "",
                "sessionID": "",
                "sex": "",
                "telphone": "",
                "username": "",
                "id": ''
            }
        } else {
            $('#newOrEditUser').modal('show')
            this.state = '编辑'
            this.newOrEditData = JSON.parse(JSON.stringify(data))
        }
    }
    //移除行
    getRemoveRow(data: any) {
        if (confirm('确定删除该用户？')) {
            let url = 'user/deleteUserByUserID.do?id=' + data.id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    toastr["success"]('删除成功');
                    this.getTableData()
                } else {
                    toastr["error"](data['message'], '提示：');
                }
            })
        }
    }
    saveRole() {
        console.log(this.newOrEditData)
        let url = ''
        if (this.state == '新建') {
            url = 'user/addUser.do?'
            this.newOrEditData.organizationID = this.selectOrgID
        } else {
            url = 'modifyUser.do'
            this.newOrEditData.organizationID = this.selectOrgID
        }
        this.CmdbService.postFileByFullUrl(url, 'userInfo=' + JSON.stringify(this.newOrEditData)).subscribe(data => {
            if (data['code'] == '000000') {
                toastr["success"]('保存成功');
                this.getTableData()
            } else {
                toastr["error"](data['message'], '提示：');
            }
        })
    }
    cancel() {
        this.newOrEditData == ''
    }


}