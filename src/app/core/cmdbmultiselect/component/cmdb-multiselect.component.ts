import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Router, ActivatedRoute } from '@angular/router';
declare var $: any;
declare var toastr: any;
@Component({
    selector: 'cmdb-multiselect',
    templateUrl: './../view/cmdb-multiselect.component.html',
    styleUrls: ['./style.css']
})
export class CmdbMultiSelectComponent implements OnInit{
    //已选中列表
    @Input()
    currentList: Array<any>;
    //完整列表
    @Input()
    totalList: Array<any>;
    @Input()
    outerWith: number;
    @Input()
    outerHeight: number;
    @Input()
    multiple: boolean;
    //未选中列表
    subObjList: Array<any> = [];
    //临时列表
    tempList: Array<any> = [];
    //新增项
    newName: string;
    //最后一项暂存
    newNameLast: string;
    //选中项序号
    selectedIndex: number = 0;

    @Output()
    addItem: EventEmitter<any> = new EventEmitter<any>()
    @Output()
    getSelectedList: EventEmitter<any> = new EventEmitter<any>()
    
    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute) {

    }

    ngOnInit() {
        console.log("新名字" + this.newName)
    }
    ngOnChanges(changes: SimpleChanges) {
        this.tempList = [...this.totalList];
        this.listFormat();
        if(undefined != this.multiple && this.multiple) {
            this.multiple = true;
        } else {
            if(this.currentList.length>1) {
                toastr["warning"]("单选框数据过多！", "提示");
                return;
            }
            this.multiple = false;
        }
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
    }

    initInput() {
        this.newName = "";
    }
    
    //格式化可选项
    listFormat() {
        for(let obj of this.currentList) {
            obj.isRemovable == false ? obj.isRemovable = false : obj.isRemovable = true;
        }
    }
    //显示可选项列表
    showSubObjList(event: any) {
        this.newName = "";
        if(event && event.target) {
            $(event.target).find('input').focus();
        }
        if(this.subObjList.length == 0) {
            this.totalList = [...this.tempList];
            for(let i in this.totalList) {
                this.totalList[i].isRemovable == false ? this.totalList[i].isRemovable = false : this.totalList[i].isRemovable = true;
                for(let j in this.currentList) {
                    if(this.currentList[j].id == this.totalList[i].id) {
                        this.totalList.splice(Number(i),1,{id:null,name:null});
                    }
                }
                if(this.totalList[i].id != null){
                    this.subObjList.push(this.totalList[i]);
                }
            }
        } else {
            this.subObjList = [];
        }
        this.getSelectedList.emit(this.currentList);
    }
    //删除选中项
    remove(index: number) {
        this.currentList.splice(index,1);
        this.showSubObjList(null);
    }
    //根据输入内容模糊匹配可选项
    getObjListByInput(event: any) {
        if(event && $(event.target).parent().parent().find(".subObjListDiv") && event.code){
            if(event.code == 'ArrowUp' && this.selectedIndex > 0){
                this.selectedIndex -= 1;
                $(event.target).parent().parent().find(".subObjListDiv").scrollTop((-1)*this.outerHeight*this.selectedIndex);
            }else if(event.code == 'ArrowDown' && this.selectedIndex < this.subObjList.length - 1){
                this.selectedIndex += 1;
                $(event.target).parent().parent().find(".subObjListDiv").scrollTop(this.outerHeight*this.selectedIndex);
            }else if(event.code != 'Enter'){
                this.selectedIndex = 0;
                $(event.target).parent().parent().find(".subObjListDiv").scrollTop(0);
            } 
        }
        this.subObjList = [];
        this.totalList = [...this.tempList];
        if(this.newName){
            if(this.newName.indexOf(",") >= 0){
                this.newName = "";
                toastr["warning"]("禁止输入逗号！", "提示");
                return;
            }
            for(let i in this.totalList){ 
                if(this.totalList[i].name.indexOf(this.newName) >= 0){
                    for(let j in this.currentList){
                        if(this.currentList[j].name == this.totalList[i].name){
                            this.totalList.splice(Number(i),1,{id:null,name:null});
                        }
                    }
                }else{
                    this.totalList.splice(Number(i),1,{id:null,name:null});
                }
            }
        }else{
            for(let i in this.totalList){
                for(let j in this.currentList){
                    if(this.currentList[j].name == this.totalList[i].name){
                        this.totalList.splice(Number(i),1,{id:null,name:null});
                    }
                }
            }
        }
        for(let i in this.totalList){
            if(this.totalList[i].id != null){
                this.subObjList.push(this.totalList[i]);
            }
        }
    }
    addCoustomObj() {
        if(this.multiple) {
            if(this.newName){
                let k: number = 0;
                for(let i in this.tempList) {
                    if(this.tempList[i].name == this.newName) {
                        this.selectedIndex = 0;
                        k = -1;
                    }
                }
                if(this.subObjList.length == 0 && k != -1) {
                    this.addItem.emit(this.newName);
                } 
                if(this.subObjList.length > 0) {
                    this.currentList.push(this.subObjList[this.selectedIndex]);
                    this.subObjList.splice(this.selectedIndex,1);
                }
            } else if (this.subObjList.length > 0) {
                this.currentList.push(this.subObjList[this.selectedIndex]);
                this.subObjList.splice(this.selectedIndex, 1);
            }
            this.selectedIndex = 0;
        } else {
            if(this.subObjList.length > 0 && this.currentList.length == 0) {
                this.currentList.push(this.subObjList[this.selectedIndex]);
                this.subObjList.splice(this.selectedIndex,1);
            } else if (this.currentList.length == 1) {
                let curTemp = [...this.currentList];
                let subTemp = [...this.subObjList];
                this.subObjList.splice(this.selectedIndex,1,curTemp[0]);
                this.currentList.splice(0,1,subTemp[this.selectedIndex]);
            }
        }
        this.newName = "";
        this.showSubObjList(null);
    }
    //重置最后一项
    resertLastValue() {
        this.newNameLast = this.newName;
    }
    //删除最后一项
    removeLastLabel() {
        if(!this.newName && !this.newNameLast && this.currentList.length > 0){
            if(!this.currentList[this.currentList.length-1].isRemovable){
                toastr["warning"]("当前项不可删除！","提示");
            }else{
                this.currentList.splice(this.currentList.length-1,1);
            }
        }
        this.getObjListByInput(null);
    }
    //从列表中选中一项
    chooseObjFromList(obj: any) {
        if(this.multiple) {
            for(let i in this.subObjList){
                if(this.subObjList[i].id == obj.id){
                    this.currentList.push(this.subObjList[i]);
                    this.subObjList.splice(Number(i),1);
                }
            }
        } else {
             if(this.currentList.length == 0) {
                for(let i in this.subObjList){
                    if(this.subObjList[i].id == obj.id){
                        this.currentList.push(this.subObjList[i]);
                        this.subObjList.splice(Number(i),1);
                    }
                }
             } else if (this.currentList.length == 1) {
                 for(let i in this.subObjList){
                    if(this.subObjList[i].id == obj.id){
                        let curTemp = [...this.currentList];
                        let subTemp = [...this.subObjList];
                        this.subObjList.splice(this.selectedIndex,1,curTemp[0]);
                        this.currentList.splice(0,1,subTemp[this.selectedIndex]);
                    }
                }
            }
        }
        this.newName = "";
        this.showSubObjList(null);
    }
    //重置当前待选中项序号
    resertSelectedIndex(index: number) {
        this.selectedIndex = index;
    }
    //将选中值传给父组件
    emitSelectedList() {
        this.subObjList = [];
        this.getSelectedList.emit(this.currentList);
    }
}