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
declare var Base64: any;
declare var md5: any;
declare var cookie: any
declare var swal: any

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
    doShow: Array<boolean> = [true, true]

    //组织管理table信息
    thData: Array<any> = [{
        name: '用户名称',
        value: 'loginname'
    }, {
        name: '姓名',
        value: 'username'
    }, {
        name: '工号',
        value: 'hireID'
    }, {
        name: '性别',
        value: 'sex'
    }, {
        name: '手机',
        value: 'mobile'
    }, {
        name: '微信',
        value: 'weChat'
    }, {
        name: '地址',
        value: 'address'
    }, {
        name: '邮箱',
        value: 'email'
    }, {
        name: '所属组织',
        value: 'mainOrgName'
    }
        , {
        name: '备注',
        value: 'comment'
    }]
    //表格内信息
    tableData: Array<any> = []

    //新建or编辑状态 数据
    state: string = ''
    newOrEditData: any = {}
    //记录原密码
    prePassword: string = ''

    //当前用户
    curUser: any = {}

    // 用户搜索关键字
    keywords: string = ''
    //页面高度
    pageHeight: string
    tabHeight: number

    //图标上传
    fileList: FileList
    //编辑图片
    editImg: boolean = false

    //改动后通知父刷新数据
    changes: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute) {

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
        this.getTableData()
    }

    //获取组织表格数据
    getTableData() {
        let url = 'user/getUserByOrgID.do?organizationID=' + this.selectOrgID + '&keyword=' + this.keywords
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.tableData = data.data
                this.userInOrg = data.data
                for (let user of this.userInOrg) {
                    if (user.sex == 'man') {
                        user.sex = '男'
                    } else if ('woman' == user.sex || 'women' == user.sex) {
                        user.sex = '女'
                    }
                }
            }
        })
    }

    //新建人员1 编辑
    newOrEditRole(data: any, ind?: number) {
        this.fileList = null
        let curThis = this
        $('#newOrEditUser').modal('show')
        if (ind && ind == 1) {
            this.state = '新建'
            this.newOrEditData = {
                "address": "",
                "comment": "",
                "email": "",
                "loginname": "",
                "hireID": "",
                "oldHireID":'',
                "mobile": "",
                "weChat":"",
                "password": "123456",
                "sessionID": "",
                "sex": "",
                "telphone": "",
                "username": "",
                "id": '',
                "imagePath": "userPictures/default.png"
            }
            document.getElementById('preview').innerHTML = '<img style="height:100px;width:100px;   -webkit-border-radius: 50%!important;-moz-border-radius: 50%!important;border-radius: 50%!important;" src="' + config.webServer + '' + this.newOrEditData.imagePath + '" />'
            let file = document.getElementById("fileInput");
            if (file.outerHTML) {
                // file.outerHTML = file.outerHTML;
                // var files = $('#fileInput')
                $('#fileInput').on('change', function (files: any) {
                    console.log(files)
                    curThis.preview(files)
                })
            }
        } else {
            this.editImg = true
            let curThis = this
            this.state = '编辑'
            document.getElementById('preview').innerHTML = '<img style="height:100px;width:100px;   -webkit-border-radius: 50%!important;-moz-border-radius: 50%!important;border-radius: 50%!important;" src="' + config.webServer + '' + data.imagePath + '" />'
            let file = document.getElementById("fileInput");
            if (file.outerHTML) {
                // var files = $('#fileInput')
                $('#fileInput').on('change', function (files: any) {
                    console.log(files)
                    curThis.preview(files)
                })
            }
            this.prePassword = data.password
            this.newOrEditData = JSON.parse(JSON.stringify(data))
        }
    }

    //重置密码
    resetPassword() {
        this.newOrEditData.password = '123456'
        toastr["success"]('重置密码为123456', '重置成功！');

    }

    //移除行
    getRemoveRow(data: any) {
        let curThis = this
        swal({
            title: '确定删除此用户吗？',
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
                    //是否当前用户
                    if (curThis.CmdbService.getUserID() == data.id) {
                        toastr["warning"]('不可删除当前用户');
                        return
                    }
                    let url = 'user/deleteUserByUserID.do?id=' + data.id
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除成功", "", "success");
                            curThis.getTableData()
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }

    //保存用户
    saveUser() {
        //验证空
        if (this.newOrEditData.username == '' || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.newOrEditData.username)) 
          || this.newOrEditData.loginname == '' || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.newOrEditData.loginname))) {
            toastr["warning"]('姓名必填且为中英文数字下划线', '提示：');
            return
        } else if (this.newOrEditData.password == '') {
            toastr["warning"]('密码不可为空', '提示：');
            return
        } else if (this.newOrEditData.email != '' && !(/^[A-Za-z0-9\u4e00-\u9fa5]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(this.newOrEditData.email))) {
            toastr["warning"]('请输入正确邮箱', '提示：');
            return
        } else if (this.newOrEditData.mobile != '' && !(/^1(3|4|5|7|8)\d{9}$/.test(this.newOrEditData.mobile))) {
            toastr["warning"]('请输入正确手机号码', '提示：');
            return
        } else if (this.newOrEditData.telphone != '' && !(/^(([0\+]\d{2,3}-)?(0\d{2,3})-)(\d{7,8})(-(\d{3,}))?$/.test(this.newOrEditData.telphone))) {
            toastr["warning"]('请输入正确电话', '提示：');
            return
        }
        let url = ''
        if (this.state == '新建') {
            url = 'user/addUser.do?'
            this.newOrEditData.organizationID = this.selectOrgID
        } else {
            url = 'user/modifyUser.do'
            this.newOrEditData.organizationID = this.selectOrgID
        }
        //验证密码是否改动 未改动不加密
        if (this.newOrEditData.password != this.prePassword) {
            //先验证长度
            if (this.newOrEditData.password.length < 6) {
                toastr["warning"]("密码长度不能少于6位", "提示：");
                document.getElementsByName("password")[0].focus();
                return false;
            }
            //密码加密
            this.newOrEditData.password = new md5().hex_md5(this.newOrEditData.password)
        }
        this.newOrEditData.sex == '男' ? this.newOrEditData.sex = 'man' : this.newOrEditData.sex == '女' ? this.newOrEditData.sex = 'woman' : this.newOrEditData.sex = ''


        let formData = new FormData();
        if (this.fileList != undefined && this.fileList.length > 0) {
            let file: File = this.fileList[0];
            formData.append('file', file, file.name);
        }
        formData.append('userInfo', JSON.stringify(this.newOrEditData))
        let curUserFlag = false
        let passChangeFlag = false
        //是否当前用户
        if (this.CmdbService.getUserID() == this.newOrEditData.id) {
            curUserFlag = true
        }
        //当前用户是否修改密码
        if (this.CmdbService.getUserPassword() != this.newOrEditData.password) {
            passChangeFlag = true
        }

        // 开始上传     

        this.CmdbService.postFileByFullUrl(url, formData).subscribe(data => {
            if (data['code'] == '000000') {
                $('#newOrEditUser').modal('hide')
                if (curUserFlag && !passChangeFlag) {
                    //修改的是当前用户
                    let url = "user/login.do";
                    // url += "?username=" + this.newOrEditData.loginname + "&password=" + this.newOrEditData.password
                    let params = {
                        "username":this.newOrEditData.loginname,
                        "password":this.newOrEditData.password
                    }
                    this.CmdbService.postDataByFullUrl(url,params,"application/json").subscribe(data => {
                        if (data["code"] == "000000") {
                            new cookie().setCookie("userID", data.data["id"], 2*60, "/");
                            new cookie().setCookie("userName", data.data["loginname"], 2*60, "/");
                            new cookie().setCookie("password", data.data["password"], 2*60, "/");
                            new cookie().setCookie("img", data.data["imagePath"], 2*60, "/");
                            new cookie().setCookie("trueName", data.data["username"], 2*60, "/");
                            new cookie().setCookie("hireID", data.data["hireID"], 2*60, "/");
                            this.CmdbService.setUser(Math.random().toString())
                        }
                    });
                } else if (curUserFlag && passChangeFlag) {
                    //当前用户修改密码要重新登录
                    swal("保存成功", "请重新登录", "success");
                    this.router.navigate(["/", "login"]);
                    return
                }
                swal("保存成功", "", "success");
                this.getTableData()
            } else {
                $('#newIconUpload').modal('hide')
                swal("保存失败", data.message, "error")
            }
        })
    }
    cancel() {
        this.newOrEditData = ''
        $('#newOrEditUser').modal('hide')
        let file = document.getElementById("fileInput");
        let preDiv = document.getElementById('preview')
        let imgs = $('#preview img')
        if (file.outerHTML) {
            // file.outerHTML = file.outerHTML;
            preDiv.removeChild(imgs[0])
        }
    }

    // 图片上传预览
    preview(file: any) {
        this.editImg = false
        let fileInfo = file.target
        this.previewImg(fileInfo)
    }
    previewImg(fileInfo: any) {
        this.editImg = false
        this.fileList = fileInfo.files
        var prevDiv = document.getElementById('preview');
        // prevDiv.innerHTML = ''
        if (fileInfo.files && fileInfo.files[0]) {
            var reader = new FileReader();
            reader.onload = function (evt: any) {
                prevDiv.innerHTML = '<img style="height:100px;width:100px;   -webkit-border-radius: 50%!important;-moz-border-radius: 50%!important;border-radius: 50%!important;" src="' + evt.target.result + '" />';
            }
            reader.readAsDataURL(fileInfo.files[0]);
        }
        else {
            prevDiv.innerHTML = '<div class="img" style="filter:progid:DXImageTransform.Microsoft.AlphaImageLoader(sizingMethod=scale,src=\'' + fileInfo.value + '\'"></div>'
        }
        let curThis = this
        $('#fileInput').on('change', function (files: any) {
            console.log(files)
            curThis.preview(files)
        })

    }
}