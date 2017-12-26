"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var zork_topo_component_1 = require("./component/zork-topo.component");
var ZorkTopoModule = (function () {
    function ZorkTopoModule() {
    }
    return ZorkTopoModule;
}());
ZorkTopoModule = __decorate([
    core_1.NgModule({
        imports: [common_1.CommonModule],
        declarations: [zork_topo_component_1.ZorkTopoComponent],
        providers: [],
        exports: [zork_topo_component_1.ZorkTopoComponent]
    })
], ZorkTopoModule);
exports.ZorkTopoModule = ZorkTopoModule;
//# sourceMappingURL=zork-topo.module.js.map