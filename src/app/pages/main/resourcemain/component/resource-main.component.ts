import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import {
    FormBuilder,
    FormGroup,
    FormControl,
    Validators
} from '@angular/forms'

@Component({

    selector: 'resource-main',
    templateUrl: './../view/resource-main.component.html',
    styleUrls: ['./style.css']
})
export class ResourceMainComponent implements OnInit {
    validateForm: FormGroup;
    _value: string = ""
    exportLoading:Boolean = false
    controlArray: any = [
        { name: 'IP' }, { name: '主机名' }, { name: '序列号' }, { name: '维护组' }, { name: '所属应用系统' }
    ];
    resetForm() {
        this.validateForm.reset();
    }
    _allChecked = false;
    // _disabledButton = true;
    // _checkedNumber = 0;
    _displayData: Array<any> = [];
    _operating = false;
    _dataSet = [];
    _dataSet2 =[];
    _indeterminate = false;

    _displayDataChange($event) {
        this._displayData = $event;
    };

    _refreshStatus() {
        const allChecked = this._displayData.every(value => value.checked === true);
        const allUnChecked = this._displayData.every(value => !value.checked);
        this._allChecked = allChecked;
        this._indeterminate = (!allChecked) && (!allUnChecked);
        // this._disabledButton = !this._dataSet.some(value => value.checked);
        // this._checkedNumber = this._dataSet.filter(value => value.checked).length;
    };

    _checkAll(value) {
        if (value) {
            this._displayData.forEach(data => data.checked = true);
        } else {
            this._displayData.forEach(data => data.checked = false);
        }
        this._refreshStatus();
    };

    _operateData() {
        this._operating = true;
        setTimeout(_ => {
            this._dataSet.forEach(value => value.checked = false);
            this._dataSet2.forEach(value => value.checked = false);
            this._refreshStatus();
            this._operating = false;
        }, 1000);
    };

    constructor(private fb: FormBuilder) {
    }

    //页面的高度自适应
    pageHeight: number
    tabHeight: number
    isVisible = false;
    allChecked = false;
    indeterminate = true;
    checkOptionsOne = [
        { label: 'Apple', value: 'Apple', checked: true },
        { label: 'Pear', value: 'Pear', checked: false },
        { label: 'Orange', value: 'Orange', checked: false },
    ];

    updateAllChecked() {
        this.indeterminate = false;
        if (this.allChecked) {
            this.checkOptionsOne.forEach(item => item.checked = true);
        } else {
            this.checkOptionsOne.forEach(item => item.checked = false);
        }
    }

    updateSingleChecked() {
        if (this.checkOptionsOne.every(item => item.checked === false)) {
            this.allChecked = false;
            this.indeterminate = false;
        } else if (this.checkOptionsOne.every(item => item.checked === true)) {
            this.allChecked = true;
            this.indeterminate = false;
        } else {
            this.indeterminate = true;
        }
    }
    showModal = () => {
        this.isVisible = true;
    }

    handleOk = (e) => {
        this.isVisible = false;
        this.exportLoading = true
    }

    handleCancel = (e) => {
        console.log(e);
        this.isVisible = false;
    }
    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 110


        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 110
                // console.log(this.pageHeight);
            });
        this.validateForm = this.fb.group({});

        for (let i of this.controlArray) {
            this.validateForm.addControl(i.name, new FormControl());
        }
        for (let i = 0; i < 46; i++) {
            this._dataSet.push({
                key: i,
                name: `Edward King ${i}`,
                age: 32,
                address: `London, Park Lane no. ${i}`,
            });
        }
        this._dataSet2 = this._dataSet
    }

    search() {
        console.log(this.validateForm.value)
    }
    seleceAllPage() {
        this._allChecked = true
        this._dataSet.forEach(data => data.checked = true);
        this._dataSet2 = this._dataSet
    }


}