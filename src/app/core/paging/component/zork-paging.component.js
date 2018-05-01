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
var ZorkPagingComponent = (function () {
    function ZorkPagingComponent() {
        //起始页
        this.begin = 1;
        //结束页
        this.end = 1;
        this.change = new core_1.EventEmitter();
    }
    ZorkPagingComponent.prototype.ngOnInit = function () {
        if (this.currPage == null) {
            this.currPage = this.begin == null ? 1 : this.begin;
        }
        this.beginNum = this.begin;
        if (this.length == null) {
            this.length = this.end - this.begin > 5 ? 5 : this.end - this.begin;
        }
        this.endNum = this.beginNum + this.length - 1;
    };
    ZorkPagingComponent.prototype.getPageNums = function () {
        var a = [];
        for (var i = this.beginNum; i <= this.endNum; i++) {
            if (Math.abs(i - this.currPage) < 3) {
                a.push(i);
            }
        }
        return a;
    };
    ZorkPagingComponent.prototype.setClasses = function (num) {
        var classes = {
            active: this.currPage == num
        };
        return classes;
    };
    ZorkPagingComponent.prototype.toBegin = function () {
        if (this.currPage != this.begin) {
            this.currPage = this.begin;
            this.beginNum = this.begin;
            this.endNum = this.beginNum + this.length - 1;
            this.emitChange();
        }
    };
    ZorkPagingComponent.prototype.toEnd = function () {
        if (this.currPage != this.end) {
            this.currPage = this.end;
            this.endNum = this.end;
            this.beginNum = this.end - this.length + 1;
            this.emitChange();
        }
    };
    ZorkPagingComponent.prototype.pre = function () {
        if (this.currPage != this.begin) {
            this.currPage--;
            if (this.currPage < this.beginNum) {
                this.beginNum--;
                this.endNum--;
            }
            this.emitChange();
        }
    };
    ZorkPagingComponent.prototype.next = function () {
        if (this.currPage != this.end) {
            this.currPage++;
            if (this.currPage > this.endNum) {
                this.endNum++;
                this.beginNum++;
            }
            this.emitChange();
        }
    };
    ZorkPagingComponent.prototype.emitChange = function () {
        this.change.emit(this.currPage);
    };
    ZorkPagingComponent.prototype.pageClick = function (num) {
        this.currPage = num;
        this.emitChange();
    };
    ZorkPagingComponent.prototype.ngOnChanges = function (changes) {
        var lengthChange = changes['length'];
        if (lengthChange != null && lengthChange.currentValue != lengthChange.previousValue) {
            if (this.currPage == null) {
                this.currPage = this.begin == null ? 1 : this.begin;
            }
            this.beginNum = this.begin;
            if (this.length == null) {
                this.length = this.end - this.begin > 5 ? 5 : this.end - this.begin;
            }
            this.endNum = this.beginNum + this.length - 1;
        }
        var currChange = changes['currPage'];
        if (currChange != null && currChange.currentValue != undefined && currChange.currentValue != currChange.previousValue) {
            this.pageClick(currChange.currentValue);
            var curVal = currChange.currentValue;
            if (curVal == 1 || curVal < this.length) {
                this.beginNum = this.begin;
                this.endNum = this.beginNum + this.length - 1;
            }
            else if (curVal > this.length) {
                this.beginNum = curVal - this.length + 1;
                this.endNum = curVal;
            }
        }
    };
    return ZorkPagingComponent;
}());
__decorate([
    core_1.Input(),
    __metadata("design:type", Number)
], ZorkPagingComponent.prototype, "totalPage", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Number)
], ZorkPagingComponent.prototype, "totalNumber", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Number)
], ZorkPagingComponent.prototype, "end", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Number)
], ZorkPagingComponent.prototype, "currPage", void 0);
__decorate([
    core_1.Output(),
    __metadata("design:type", Object)
], ZorkPagingComponent.prototype, "change", void 0);
__decorate([
    core_1.Input(),
    __metadata("design:type", Number)
], ZorkPagingComponent.prototype, "length", void 0);
ZorkPagingComponent = __decorate([
    core_1.Component({
        selector: 'zork-paging',
        templateUrl: './../view/zork-paging.component.html',
        styleUrls: ['./../view/style.css']
    })
], ZorkPagingComponent);
exports.ZorkPagingComponent = ZorkPagingComponent;
//# sourceMappingURL=zork-paging.component.js.map