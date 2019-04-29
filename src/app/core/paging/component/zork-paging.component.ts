import { Component, Input, Output, OnInit, EventEmitter, OnChanges, SimpleChanges, SimpleChange } from '@angular/core';

@Component({

    selector: 'zork-paging',
    templateUrl: './../view/zork-paging.component.html',
    styleUrls: ['./../view/style.css']
})
export class ZorkPagingComponent implements OnInit, OnChanges {

    // 总页数和总条数
    @Input() totalPage: number;
    @Input() totalNumber: number;
    //起始页
    begin: number = 1;
    //结束页
    @Input()
    end: number = 1;
    //当前页
    @Input()
    currPage: number;

    @Output()
    change = new EventEmitter<number>();

    @Input()
    isShow: boolean = true

    beginNum: number;

    endNum: number;


    @Input()
    length: number;

    ngOnInit() {
        if (this.currPage == null) {
            this.currPage = this.begin == null ? 1 : this.begin;
        }

        this.beginNum = this.begin;
        if (this.length == null) {
            this.length = this.end - this.begin > 5 ? 5 : this.end - this.begin;
        }
        this.endNum = this.beginNum + this.length - 1;
    }

    getPageNums(): number[] {
        let a: any[] = [];
        for (let i = this.beginNum; i <= this.endNum; i++) {
            if (Math.abs(i - this.currPage) < 3) {
                a.push(i);
            }
        }
        return a;
    }

    setClasses(num: number) {
        let classes = {
            active: this.currPage == num
        };
        return classes;
    }

    toBegin() {
        if (this.currPage != this.begin) {
            this.currPage = this.begin;
            this.beginNum = this.begin;
            this.endNum = this.beginNum + this.length - 1;
            this.emitChange();
        }
    }

    toEnd() {
        if (this.currPage != this.end) {
            this.currPage = this.end;
            this.endNum = this.end;
            this.beginNum = this.end - this.length + 1;
            this.emitChange();
        }
    }

    pre() {
        if (this.currPage != this.begin) {
            this.currPage--;
            if (this.currPage < this.beginNum) {
                this.beginNum--;
                this.endNum--;
            }
            this.emitChange();
        }
    }

    next() {
        if (this.currPage != this.end) {
            this.currPage++;
            if (this.currPage > this.endNum) {
                this.endNum++;
                this.beginNum++;
            }
            this.emitChange();
        }
    }

    emitChange() {
        this.change.emit(this.currPage);
    }

    pageClick(num: number) {
        this.currPage = num;
        this.emitChange()
    }

    ngOnChanges(changes: SimpleChanges) {
        let lengthChange: SimpleChange = changes['length'];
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

        let currChange: SimpleChange = changes['currPage'];
        console.log('currChange',currChange);
        if (currChange != null && currChange.currentValue != undefined && currChange.currentValue != currChange.previousValue) {
            this.pageClick(currChange.currentValue);
            let curVal = currChange.currentValue;
            if (curVal == 1 || curVal < this.length) {
                this.beginNum = this.begin;
                this.endNum = this.beginNum + this.length - 1;
            } else if (curVal > this.length) {
                this.beginNum = curVal - this.length + 1;
                this.endNum = curVal;
            }

        }
    }
}