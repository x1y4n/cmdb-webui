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
var router_1 = require("@angular/router");
var platform_browser_2 = require("@angular/platform-browser");
var cmdb_service_service_1 = require("../../service/cmdb-service.service");
var ZorkMenuComponent = (function () {
    function ZorkMenuComponent(router, activateRoute, titleService, service, sanitizer, renderer) {
        this.router = router;
        this.activateRoute = activateRoute;
        this.titleService = titleService;
        this.service = service;
        this.sanitizer = sanitizer;
        this.renderer = renderer;
        this.rootdata = [];
        this.owertype = '';
        this.id = '';
    }
    ZorkMenuComponent.prototype.ngOnInit = function () {
    };
    ZorkMenuComponent.prototype.initStatus = function () {
        // this.activateRoute.children[0].params.subscribe(params => {
        // let id:any = params['id'];
        // if(id == null) {
        //     id = params['params'].split('%%')[0]
        // }
        // let item: Array<any> = $('.' + this.id);
        // if(item == null) {
        //     return;
        // }
        // let rootClass = document.getElementsByClassName("nav-item start active");
        // if (rootClass.length > 0) {
        //     rootClass[0].setAttribute("class", "nav-item");
        // }
        // let clazz = document.getElementsByClassName("nav-item active");
        // if (clazz.length > 0) {
        //     clazz[0].setAttribute("class", "nav-item");
        // }
        // let ili = item[0].parentElement;
        // ili.setAttribute("class", "nav-item active");
        // let ro = this.findParentElement(item[0].parentElement);
        // ro.setAttribute("class", "nav-item start active");
        // })
    };
    ZorkMenuComponent.prototype.ngAfterViewInit = function () {
        this.setMenu();
    };
    ZorkMenuComponent.prototype.setMenu = function () {
        var _this = this;
        var url = "dyn/ITreeNodeService/GetMenuItem";
        url += "?owerType=" + this.owertype + "&parentID=" + this.parentID + "&level=" + this.level;
        this.service.getData(url, true).subscribe(function (data) {
            if (data["code"] == "000000") {
                _this.data = data["data"];
                _this.rootdata = _this.data["Children"];
                _this.getRowData(_this.rootdata);
                _this.initStatus();
            }
        });
    };
    ZorkMenuComponent.prototype.getRowData = function (basedata) {
        var _this = this;
        if (document.getElementById("ul1") == null) {
            return;
        }
        var rootHtml = "\n          <li class=\"sidebar-toggler-wrapper hide\">\n                <div class=\"sidebar-toggler\">\n                    <span></span>\n                </div>\n            </li> \n             <li class=\"sidebar-search-wrapper\">\n              <div class=\"sidebar-search\" ></div>\n             </li>";
        if (basedata != null) {
            var sel = " start active"; //是否选中
            basedata.forEach(function (rodata) {
                var Feildsicon = rodata["Feilds"]["Icon"];
                var ico = (Feildsicon == undefined || Feildsicon == "") ? "icon-bulb" : Feildsicon;
                var htmlData = "<li class=\"nav-item\" name=\"root\" [class.active]=\"\">";
                htmlData += "<a class=\" nav-toggle\" >";
                htmlData += "<i class=\"" + ico + "\"></i>";
                htmlData += "<span class=\"title\"> " + rodata["TreeNodeName"] + "</span>";
                htmlData += "<span class=\"selected\"></span>";
                htmlData += "<span class=\"arrow\"></span> </a>";
                htmlData += _this.setChildrenData(rodata["Children"]);
                htmlData += "</li>";
                rootHtml += htmlData;
            });
        }
        document.getElementById("ul1").innerHTML = rootHtml;
        var commonas = document.getElementsByClassName('nav-link');
        var _loop_1 = function (i) {
            var element = new core_1.ElementRef(commonas[i]).nativeElement;
            var attr = commonas[i].getAttribute('link');
            this_1.renderer.listen(element, 'click', function () {
                if (attr != null) {
                    _this.navigate(attr);
                }
                var rootClass = document.getElementsByClassName("nav-item start active");
                if (rootClass.length > 0) {
                    rootClass[0].setAttribute("class", "nav-item");
                }
                var clazz = document.getElementsByClassName("nav-item active");
                if (clazz.length > 0) {
                    clazz[0].setAttribute("class", "nav-item");
                }
                var ili = commonas[i].parentElement;
                ili.setAttribute("class", "nav-item active");
                var ro = _this.findParentElement(commonas[i].parentElement);
                ro.setAttribute("class", "nav-item start active");
                //console.log("root :" + ro.getAttribute("name") + "-" + ro.classList);
            });
        };
        var this_1 = this;
        for (var i = 0; i < commonas.length; i++) {
            _loop_1(i);
        }
    };
    ZorkMenuComponent.prototype.setChildrenData = function (children) {
        var _this = this;
        var ChiHtml = "";
        if (children != null) {
            ChiHtml += "<ul class=\"sub-menu\"> ";
            children.forEach(function (data) {
                var clazz = data["Feilds"]["CommandText"].split('/')[1];
                if (clazz.indexOf('%%') != -1) {
                    clazz = clazz.split('%%')[0];
                }
                ChiHtml += "<li class=\"nav-item\" [class.open]=\"\">";
                ChiHtml += "<a class='nav-link " + clazz + "' link=\"" + data["Feilds"]["CommandText"] + "\" >";
                ChiHtml += "<i class=\"icon-docs\"></i>";
                ChiHtml += "<span class=\"title\"> " + data["TreeNodeName"] + "</span>";
                ChiHtml += "</a>";
                if (data["Children"] != null) {
                    ChiHtml += _this.setChildrenData(data["Children"]);
                }
                ChiHtml += "</li>";
            });
            ChiHtml += "</ul>";
        }
        return ChiHtml;
    };
    ZorkMenuComponent.prototype.findParentElement = function (paren) {
        if (paren.getAttribute("name") == "root") {
            return paren;
        }
        else {
            return this.findParentElement(paren.parentElement);
        }
    };
    ZorkMenuComponent.prototype.navigate = function (path) {
        if (path != '') {
            //this.titleService.setTitle(title);
            this.currentRouter = path;
            this.router.navigate([path], { relativeTo: this.activateRoute });
        }
    };
    ZorkMenuComponent.prototype.getChildrenData = function (children) {
        if (children === null) {
            return [];
        }
        else {
            return children;
        }
    };
    ZorkMenuComponent.prototype.ngOnChanges = function (changes) {
        var idChange = changes['id'];
        if (idChange != null && idChange.currentValue != idChange.previousValue) {
            this.initStatus();
        }
    };
    return ZorkMenuComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], ZorkMenuComponent.prototype, "owertype", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], ZorkMenuComponent.prototype, "parentID", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], ZorkMenuComponent.prototype, "level", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], ZorkMenuComponent.prototype, "id", void 0);
ZorkMenuComponent = __decorate([
    core_1.Component({
        selector: "zork-menu",
        templateUrl: "././../view/zork-menu.component.html"
    }),
    __metadata("design:paramtypes", [router_1.Router,
        router_1.ActivatedRoute,
        platform_browser_2.Title,
        cmdb_service_service_1.CmdbService,
        platform_browser_1.DomSanitizer,
        core_1.Renderer])
], ZorkMenuComponent);
exports.ZorkMenuComponent = ZorkMenuComponent;
//# sourceMappingURL=zork-menu.component.js.map