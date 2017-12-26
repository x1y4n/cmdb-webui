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
        this.data = {};
        this.topologyEditor = new TopologyEditor();
    }
    ZorkTopoComponent.prototype.ngOnInit = function () {
        if (this.topoGraphSelected.ConsumeGraphID) {
            this.id = this.topoGraphSelected.ConsumeGraphID;
        }
        else {
            //此id需要根据已有拓扑图最大ID顺序编号
            this.id = 111111111;
        }
        console.log("this.id =" + this.id);
    };
    ZorkTopoComponent.prototype.ngAfterViewInit = function () {
        if (document.getElementById(this.id) != null) {
            var element = document.getElementById(this.id);
            var childNodes = element.childNodes;
            if (childNodes != null && childNodes.length > 0) {
                element.removeChild(element.childNodes[0]);
            }
            var params = {
                divId: this.id,
                viewType: this.type,
                topoGraphSelected: this.topoGraphSelected.TopologyJson,
            };
            this.topologyEditor.init(params);
        }
    };
    return ZorkTopoComponent;
}());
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
    __metadata("design:type", Object)
], ZorkTopoComponent.prototype, "indicator", void 0);
ZorkTopoComponent = __decorate([
    core_1.Component({
        selector: 'zork-topo',
        templateUrl: "./../view/zork-topo.html"
    })
], ZorkTopoComponent);
exports.ZorkTopoComponent = ZorkTopoComponent;
//# sourceMappingURL=zork-topo.component.js.map