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
var cmdb_service_service_1 = require("../../../core/service/cmdb-service.service");
var Observable_1 = require("rxjs/Observable");
var router_1 = require("@angular/router");
var rela_service_service_1 = require("../rela-service.service");
var CmdbRelaComponent = (function () {
    function CmdbRelaComponent(CmdbService, RelaService, router) {
        this.CmdbService = CmdbService;
        this.RelaService = RelaService;
        this.router = router;
        //选中的关系
        this.selectRela = {};
        //当前操作
        this.deal = '';
        this.colors = [];
        //线条粗细
        this.lineWidth = [{
                value: 1,
                name: '1px'
            }, {
                value: 2,
                name: '2px'
            }, {
                value: 3,
                name: '3px'
            }, {
                value: 4,
                name: '4px'
            }, {
                value: 5,
                name: '5px'
            }];
        //线条样式
        this.lineStyle = [{
                value: 'arc',
                name: '',
                url: require('../../../../../src/assets/img/toolbar/arcchangeLinkType.png')
            }, {
                value: 'flexional',
                name: '',
                url: require('../../../../../src/assets/img/toolbar/flexionalchangeLinkType.png')
            }, {
                value: 'orthogonal',
                name: '',
                url: require('../../../../../src/assets/img/toolbar/changeLinkType.png')
            }, {
                value: 'extend.top',
                name: '',
                url: require('../../../../../src/assets/img/toolbar/extend.topchangeLinkType.png')
            }, {
                value: 'extend.left',
                name: '',
                url: require('../../../../../src/assets/img/toolbar/extend.leftchangeLinkType.png')
            }, {
                value: 'extend.right',
                name: '',
                url: require('../../../../../src/assets/img/toolbar/extend.rightchangeLinkType.png')
            }, {
                value: 'extend.bottom',
                name: '',
                url: require('../../../../../src/assets/img/toolbar/extend.bottomchangeLinkType.png')
            }];
        //线条虚实
        this.linePattern = [{
                value: [10, 0],
                name: '实线',
                url: require('../../../../../src/assets/img/toolbar/changeLinkPattern.png')
            }, {
                value: [2, 2],
                name: '虚线1',
                url: require('../../../../../src/assets/img/toolbar/dash1changeLinkPattern.png')
            }, {
                value: [4, 4],
                name: '虚线2',
                url: require('../../../../../src/assets/img/toolbar/dash2changeLinkPattern.png')
            }, {
                value: [6, 6],
                name: '虚线3',
                url: require('../../../../../src/assets/img/toolbar/dash3changeLinkPattern.png')
            }, {
                value: [8, 8],
                name: '虚线4',
                url: require('../../../../../src/assets/img/toolbar/dash4changeLinkPattern.png')
            }, {
                value: [10, 10],
                name: '虚线5',
                url: require('../../../../../src/assets/img/toolbar/dash5changeLinkPattern.png')
            }
        ];
        //结果存放
        this.resultSet = {
            name: '',
            'link.des': '',
            'link.color': '',
            'link.width': null,
            'link.type': '',
            'link.pattern': []
        };
    }
    CmdbRelaComponent.prototype.ngOnInit = function () {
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
        this.colors = config.linkColor;
        this.RelaService.getSelRela().subscribe(function (rela) {
            if (rela == 'new') {
                _this.deal = 'new';
                _this.resultSet = {
                    name: '',
                    'link.des': '',
                    'link.color': 'red',
                    'link.width': '1',
                    'link.type': 'arc',
                    'link.pattern': [10, 0],
                    ralationshipTypeID: ''
                };
            }
            else {
                _this.deal = 'edit';
                _this.selectRela = rela;
                _this.resultSet.name = rela['ralationshipTypeName'];
                _this.resultSet.ralationshipTypeID = rela['ralationshipTypeID'];
                _this.resultSet['link.color'] = rela['styleObject'] && rela['styleObject']['link.color'] || 'black';
                _this.resultSet['link.width'] = rela['styleObject'] && rela['styleObject']['link.width'] || 1;
                _this.resultSet['link.des'] = rela['styleObject'] && rela['styleObject']['link.des'] || '';
                _this.resultSet['link.type'] = rela['styleObject'] && rela['styleObject']['link.type'] || 'arc';
                if (rela['styleObject'] && rela['styleObject']['link.pattern']) {
                    _this.resultSet['link.pattern'] = [];
                    _this.resultSet['link.pattern'] = [rela['styleObject']['link.pattern'][0], rela['styleObject']['link.pattern'][1]];
                }
                else {
                    _this.resultSet['link.pattern'] = [10, 0];
                }
                console.log(rela);
                console.log(_this.resultSet);
                console.log(_this.resultSet['link.pattern']);
            }
        });
    };
    //选择线条样式
    CmdbRelaComponent.prototype.selectLineStyle = function (value) {
        this.resultSet['link.type'] = value;
    };
    //选择线条虚实
    CmdbRelaComponent.prototype.selectLinePattern = function (value) {
        this.resultSet['link.pattern'] = value;
    };
    // 选择线条颜色
    CmdbRelaComponent.prototype.selectLineColor = function (value) {
        this.resultSet['link.color'] = value;
    };
    //保存
    CmdbRelaComponent.prototype.saveRela = function () {
        var _this = this;
        console.log(this.resultSet);
        if (this.resultSet['name'] == '' || !(/^[\u4e00-\u9fa5]+$/.test(this.resultSet['name']))) {
            toastr["warning"]("请输入正确的关系名称", "模型关系");
        }
        else {
            var name_1 = this.resultSet.name;
            var url = 'ralationship/addRalationshipType.do';
            var result = {};
            if (this.resultSet.ralationshipTypeID == '') {
                // 新建关系
                result['ralationshipTypeName'] = this.resultSet.name;
            }
            else {
                result['ralationshipTypeID'] = this.resultSet.ralationshipTypeID;
            }
            var obj = {
                'link.color': this.resultSet['link.color'],
                'link.width': this.resultSet['link.width'],
                'link.pattern': this.resultSet['link.pattern'],
                'link.des': this.resultSet['link.des'],
                'link.type': this.resultSet['link.type'],
                "arrow.from.color": this.resultSet['link.color'],
                "arrow.to.color": this.resultSet['link.color'],
                "shadow.blur": 10,
                "outer.width": 0,
                "lable.color": "black",
                "label.fill": true,
                "link.bundle.gap": 10,
                "arrow.to.height": 4 * this.resultSet['link.width'],
                "arrow.to.width": 9 * this.resultSet['link.width'],
                "arrow.to": true,
                "shadow.yoffset": 6,
                "label.color": "black",
                "label.fill.color": "white",
                "lable.font": "12px Arial",
                "arrow.from.height": 4 * this.resultSet['link.width'],
                "arrow.from.width": 9 * this.resultSet['link.width'],
                "shadow.xoffset": 6
            };
            result['style'] = JSON.stringify(obj);
            result['isSystemDefined'] = 0;
            var param = '&addJson=' + JSON.stringify(result);
            this.CmdbService.postDataByFullUrl(url, param).subscribe(function (data) {
                if (data['code'] == '000000') {
                    swal("保存成功", "", "success");
                    _this.RelaService.setSaveRela(name_1);
                }
                else {
                    swal("保存失败", data.message, "error");
                }
            });
        }
    };
    return CmdbRelaComponent;
}());
CmdbRelaComponent = __decorate([
    core_1.Component({
        selector: 'cmdb-rela',
        templateUrl: './../view/cmdb-rela.component.html',
        styleUrls: ['./style.css']
    }),
    __metadata("design:paramtypes", [cmdb_service_service_1.CmdbService,
        rela_service_service_1.RelaService,
        router_1.Router])
], CmdbRelaComponent);
exports.CmdbRelaComponent = CmdbRelaComponent;
//# sourceMappingURL=cmdb-rela.component.js.map