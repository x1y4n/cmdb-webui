import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var toastr: any;
declare var $: any
@Component({
    selector: 'cmdb-authority-tab',
    templateUrl: './../view/cmdb-authority-tab.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbAuthorityTabComponent implements OnChanges {

    //显示tab内页
    @Input()
    show: string = '1'


    //接受父传递数据
    @Input()
    allLabelData: Array<any> = []
    @Input()
    labelsData: Array<any> = []
    //传入当前labelGroup
    @Input()
    labelGroup: any = {}

    //是否显示操作
    doShow: boolean = false
    
    //页面高度
    pageHeight: string
    tabHeight: number

    //传给table信息 表头 内容
    thData: Array<any> = []
    tableData: Array<any> = []

    //btn文字
    btn1: string = '关联标签'

    //功能授权 checkbox格式
    checkboxData: Array<any> = [{
        name: '新建',
        value: 'new',
        select: false
    }, {
        name: '编辑',
        value: 'edit',
        select: false
    }, {
        name: '修改',
        value: 'modify',
        select: false
    }, {
        name: '删除',
        value: 'delete',
        select: false
    }, {
        name: '查询',
        value: 'search',
        select: false
    }, {
        name: '导出',
        value: 'export',
        select: false
    }, {
        name: '导入',
        value: 'import',
        select: false
    }, {
        name: '打印',
        value: 'print',
        select: false
    }]

    //关联标签复选框
    labelCheckbox: Array<any> = []
    //记录旧值
    checkdatas: Array<any> = []
    constructor(private CmdbService: CmdbService) { }

    ngOnInit() {
        // 页面监听
        this.tabHeight = document.documentElement.clientHeight - 135

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = (document.documentElement.clientHeight - 80) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 135
                console.log(this.pageHeight);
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
        }
        this.showOrNot('1')
    }
    ngOnChanges() {
        this.showOrNot('1')
        //将标签所有数据转换格式{labelGroupName:名字,labelGroupID:3,select:false}
        for (let arr of this.allLabelData) {
            let obj = {}
            obj['labelName'] = arr['labelName']
            obj['labelID'] = arr['labelID']
            obj['select'] = false
            this.labelCheckbox.push(obj)
        }
    }
    //切换tab
    showOrNot(ind: string) {
        this.show = ind
        if (ind == '1') {
            this.thData = [{
                name: '标签名',
                value: 'labelName'
            }, {
                name: '标签规则',
                value: 'rule'
            }, {
                name: '备注',
                value: 'description'
            }, {
                name: '标签分类',
                value: 'labelKind'
            }]
            //判断已有的checkbox值打上勾
            this.tableData = this.labelsData
            for (let tabs of this.labelsData) {
                for (let tab of this.labelCheckbox) {
                    if (tabs.labelName == tab.labelName) {
                        tab.select = true
                    }
                }
            }
            this.checkdatas = this.labelCheckbox
        } else {
            this.getPrivilege()

        }
    }
    //关联标签保存取消
    btnFun1() {
        $('#matchLabel').modal('show')
    }
    save() {

    }
    cancel() {
        this.labelCheckbox = this.checkdatas
    }

    //获取功能授权已有数据
    getPrivilege() {
        let url = 'authorityLabel/getPrivilegeByLabelGroupID.do?labelGroupID=' + this.labelGroup.labelGroupID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                for (let curData of data.data) {
                    for (let arr of this.checkboxData) {
                        if (curData.privilege == arr.value) {
                            arr.select = true
                        }
                    }
                }
            }
        })
    }
    //保存功能授权checkbox 格式 arrayPrivilege=['new','edit']
    savePrivilege() {
        let dataArr = []
        for (let obj of this.checkboxData) {
            if (obj.select == true) {
                dataArr.push(obj.value)
            }
        }
        let url = 'authorityLabel/attachPrivilegeToLabelGroup.do'
        let params = 'labelGroupID=' + this.labelGroup.labelGroupID + '&arrayPrivilege=' + dataArr
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data.code == '000000') {
                toastr["success"]('保存成功');
            } else {
                toastr["error"](data.message, '提示：');
            }
        })
    }
}