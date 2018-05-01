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
var ZorkTopoComponent = (function () {
    function ZorkTopoComponent() {
        this.event = new core_1.EventEmitter();
        this.getWidth = new core_1.EventEmitter();
        this.data = {};
        this.topologyEditor = new TopologyEditor();
    }
    ZorkTopoComponent.prototype.ngOnInit = function () {
        if ('instance' == this.moduleOrInstance && this.topoGraphSelected.consumeGraphID) {
            this.id = this.topoGraphSelected.consumeGraphID;
        }
        if (('module' == this.moduleOrInstance || 'viewInstance' == this.moduleOrInstance) && null != this.topoGraphSelected) {
            this.id = 'moduleRelationshipDiv';
        }
    };
    ZorkTopoComponent.prototype.ngOnChanges = function (changes) {
        this.addParamsObj();
    };
    ZorkTopoComponent.prototype.ngAfterViewInit = function () {
        this.addParamsObj();
    };
    ZorkTopoComponent.prototype.addParamsObj = function () {
        if (document.getElementById(this.id) != null) {
            var element = document.getElementById(this.id);
            var childNodes = element.childNodes;
            if (childNodes != null && childNodes.length > 0) {
                element.removeChild(element.childNodes[0]);
            }
            var params = {
                consumeGraphID: this.topoGraphSelected.consumeGraphID,
                groupID: this.topoGraphSelected.groupID,
                divId: this.id,
                viewType: this.type,
                topoGraphSelected: this.topoGraphSelected.topologyJson,
                moduleOrInstance: this.moduleOrInstance,
            };
            console.log("params");
            this.topologyEditor.init(params);
        }
    };
    ZorkTopoComponent.prototype.bdlchangeSelectedModule = function () {
        clearTimeout(this.timer);
        if (this.moduleOrInstance == "viewInstance") {
            this.getSelectNodeType();
        }
    };
    ZorkTopoComponent.prototype.changeSelectedModule = function () {
        clearTimeout(this.timer);
        this.timer = setTimeout(function () {
        }, 250);
        if (this.moduleOrInstance == "module") {
            this.getSelectNodeType();
        }
        // console.log(this.selectedModuleID)
    };
    ZorkTopoComponent.prototype.getSelectNodeType = function () {
        if (null != this.topologyEditor.network.getElementBox().getSelectionModel().getLastData()) {
            var lastNode = this.topologyEditor.network.getElementBox().getSelectionModel().getLastData();
            if (JSON.stringify(lastNode._styleMap).indexOf("group") < 0) {
                this.selectedModuleID = this.topologyEditor.network.getElementBox().getSelectionModel().getLastData()._id;
                this.event.emit(this.selectedModuleID.indexOf('_self') >= 0 ? this.selectedModuleID.substring(0, this.selectedModuleID.indexOf('_self')) : this.selectedModuleID);
            }
        }
    };
    return ZorkTopoComponent;
}());
__decorate([
    core_1.Output(),
    __metadata("design:type", Object)
], ZorkTopoComponent.prototype, "event", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", Object)
], ZorkTopoComponent.prototype, "getWidth", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], ZorkTopoComponent.prototype, "type", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], ZorkTopoComponent.prototype, "getTradeTopoUrl", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], ZorkTopoComponent.prototype, "topoGraphSelected", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", String)
], ZorkTopoComponent.prototype, "moduleOrInstance", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Object)
], ZorkTopoComponent.prototype, "indicator", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Array)
], ZorkTopoComponent.prototype, "bgColor", void 0);
ZorkTopoComponent = __decorate([
    core_1.Component({
        selector: 'zork-topo',
        templateUrl: "./../view/zork-topo.html"
    })
], ZorkTopoComponent);
exports.ZorkTopoComponent = ZorkTopoComponent;
//# sourceMappingURL=zork-topo.component.js.map