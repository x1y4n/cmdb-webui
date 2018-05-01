"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var core_1 = require("@angular/core");
var platform_browser_1 = require("@angular/platform-browser");
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var ng2_file_upload_1 = require("ng2-file-upload");
var Observable_1 = require("rxjs/Observable");
var router_1 = require("@angular/router");
var CmdbIconComponent = (function () {
    function CmdbIconComponent(router, sanitizer, route, CmdbService) {
        this.router = router;
        this.sanitizer = sanitizer;
        this.route = route;
        this.CmdbService = CmdbService;
        this.uploader = new ng2_file_upload_1.FileUploader({
            url: "moduleImage/addModuleImage.do",
            method: "POST",
            allowedFileType: ['png', 'svg', 'gif', 'jpeg', 'jpg', 'bmp'],
            removeAfterUpload: true,
            isHTML5: false,
            autoUpload: false
        });
        //显示图标上传btn
        this.upIcon = false;
        //验证上传图标类型
        this.checkIconType = false;
        //hover显示垃圾桶
        this.showDeleteID = '';
        //图片改动后发送给父
        this.iconChange = new core_1.EventEmitter();
        this.getAllIcon();
    }
    CmdbIconComponent.prototype.ngOnInit = function () {
        var _this = this;
        this.pageHeight = document.documentElement.clientHeight - 105;
        this.tabHeight = document.documentElement.clientHeight - 145;
        // 页面监听
        Observable_1.Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe(function (event) {
            // 这里处理页面变化时的操作
            _this.pageHeight = document.documentElement.clientHeight - 105;
            _this.tabHeight = document.documentElement.clientHeight - 145;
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
        };
    };
    //nav改变传递moduleID显示相应模型数据
    CmdbIconComponent.prototype.ngOnChanges = function () {
        $('.searBar').innerHTML = '';
        this.getAllIcon();
        if (this.tabInfo == '' || this.tabInfo == undefined) {
            return;
        }
        else {
            for (var i in this.allIcon) {
                if (this.allIcon[i]['imageGroupID'] == this.tabInfo) {
                    this.iconInUnit = this.allIcon[i]['Children'];
                }
            }
        }
    };
    //获取所有图标组及图标 
    CmdbIconComponent.prototype.getAllIcon = function (keyword) {
        var _this = this;
        if (keyword && keyword != undefined) {
            var url = 'moduleImage/getModuleImageList.do?imageGroupID=' + this.tabInfo;
            var param = 'imageName=' + keyword;
            this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
                if (data['code'] == '000000') {
                    _this.iconInUnit = data['data'][0]['Children'];
                    if (data['data'][0]['Children'] == [] || !data['data'][0]['Children'] || data['data'][0]['Children'] == '') {
                        toastr["warning"]('没有符合条件的图标', "图标");
                    }
                }
            });
        }
        else {
            var url = 'moduleImage/getModuleImageList.do?imageName=' + '' + '&imageGroupID=' + this.tabInfo;
            this.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                if (data['code'] == '000000') {
                    _this.allIcon = data['data'];
                    _this.iconInUnit = _this.allIcon[0]['Children'];
                }
            });
        }
    };
    //搜索清空自动请求数据
    CmdbIconComponent.prototype.getKeyword = function (keyword) {
        if (keyword == '' && keyword === undefined) {
            this.getAllIcon();
        }
    };
    //上传icon
    CmdbIconComponent.prototype.importModule = function (flag, event) {
        this.upIcon = flag;
        this.fileList = event.target.files;
        //先判断是否类型正确
        if (this.fileList[0].type != 'image/jpeg' && this.fileList[0].type != 'image/jpg' && this.fileList[0].type != 'image/bmp' && this.fileList[0].type != 'image/png' && this.fileList[0].type != 'image/svg' && this.fileList[0].type != 'image/gif') {
            this.checkIconType = false;
        }
        else {
            this.checkIconType = true;
        }
        console.log(this.fileList);
    };
    //隐藏上传btn
    CmdbIconComponent.prototype.disUploadBtn = function (flag) {
        this.upIcon = flag;
    };
    // 定义事件，上传图标     
    CmdbIconComponent.prototype.uploadIcon = function () {
        var _this = this;
        if (this.iconName == '' || this.iconName == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.iconName))) {
            toastr["warning"]("请输入正确的图标名", "图标");
        }
        else if (!this.checkIconType) {
            toastr["warning"]("请上传正确的图标类型", "图标");
        }
        else {
            var file = this.fileList[0];
            var formData = new FormData();
            formData.append('imageFile', file, file.name);
            formData.append('imageName', this.iconName);
            formData.append('imageGroupID', this.tabInfo);
            // 开始上传     
            var url = 'moduleImage/addModuleImage.do';
            this.CmdbService.postFileByFullUrl(url, formData).subscribe(function (data) {
                if (data['code'] == '000000') {
                    $('#newIconUpload').modal('hide');
                    swal("上传成功", "", "success");
                    _this.getAllIcon();
                    _this.iconName = '';
                    _this.upIcon = false;
                    _this.checkIconType = false;
                    $('#closeUpIcon').click();
                    var change = {
                        tabInfo: _this.tabInfo,
                        flag: Math.random()
                    };
                    _this.iconChange.emit(change);
                }
                else {
                    $('#newIconUpload').modal('hide');
                    swal("上传失败", data.message, "error");
                    _this.iconName = '';
                    $('#closeUpIcon').click();
                    _this.checkIconType = false;
                    _this.upIcon = false;
                }
            });
        }
    };
    //删除单个图标
    CmdbIconComponent.prototype.delIcon = function (id) {
        var curThis = this;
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
        }, function (isConfirm) {
            if (isConfirm) {
                var url = 'moduleImage/delModuleImage.do?imageID=' + id;
                curThis.CmdbService.getDataByFullUrl(url).subscribe(function (data) {
                    if (data['code'] == '000000') {
                        swal("删除成功", "", "success");
                        curThis.getAllIcon();
                        var change = {
                            tabInfo: curThis.tabInfo,
                            flag: Math.random()
                        };
                        curThis.iconChange.emit(change);
                    }
                    else {
                        swal("删除失败", data.message, "error");
                    }
                });
            }
            else {
                return;
            }
        });
    };
    return CmdbIconComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], CmdbIconComponent.prototype, "tabInfo", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", core_1.EventEmitter)
], CmdbIconComponent.prototype, "iconChange", void 0);
CmdbIconComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-icon',
        templateUrl: './../view/cmdb-icon.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [router_1.Router, platform_browser_1.DomSanitizer, router_1.ActivatedRoute, cmdb_service_service_1.CmdbService])
], CmdbIconComponent);
exports.CmdbIconComponent = CmdbIconComponent;
//# sourceMappingURL=cmdb-icon.component.js.map