import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
declare let config: any;
declare var toastr: any;
declare var $: any
declare var swal: any

@Component({
    selector: 'cmdb-authority-tab',
    templateUrl: './../view/cmdb-authority-tab.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbAuthorityTabComponent implements OnChanges {

    //显示tab内页
    @Input()
    show: string = '1'

    @Output()
    changes: EventEmitter<any> = new EventEmitter<any>()

    //获取所有标签分类
    LabelInKind: Array<any> = []
    //选中的标签分类
    selNavTabstory: string = ''

    //接受父传递数据
    @Input()
    allLabelData: Array<any> = []
    @Input()
    labelsData: Array<any> = []
    //传入当前labelGroup
    @Input()
    labelGroup: any = {}

    //分组下所有标签情况
    allUsersData: Array<any> = []

    //是否显示操作
    doShow: Array<boolean> = [false, true]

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
    //标签search
    tabSearch: any = ''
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
        this.selectedLi('系统标签')
        this.tabSearch = ''
    }
    ngOnChanges() {
        this.showOrNot('1')
        this.getPrivilege()
        // this.getLabelInKind(this.selNavTabstory)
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
            this.tableData = this.labelsData

        } else {
            this.getPrivilege()

        }
    }
    //关联标签保存取消
    btnFun1() {
        this.tabSearch = ''
        $('#matchLabel').modal('show')
        this.selNavTabstory = '系统标签'
        this.allLabelData = []
        this.getAllLabel()
        this.getLabelInKind('系统标签')
    }
    save() {
        let arr = []
        for (let obj of this.allLabelData) {
            if (obj.select == true) {
                arr.push(obj.labelID)
            }
        }
        let url = 'authorityLabel/attachLabelToLabelGroup.do'
        let params = 'labelGroupID=' + this.labelGroup.labelGroupID + '&arrayID=' + arr
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data.code == '000000') {
                swal("保存成功", "", "success");
                $('#matchLabel').modal('hide')
                this.changes.emit(this.labelGroup)
            } else {
                swal("保存失败", data.message, "error")
            }
        })
    }
    cancel() {
        this.labelCheckbox = this.checkdatas
    }

    //获取分组下所有用户的关联情况
    /*
    {
                labelName: '名称',
                labelID: '00',
                select: boolean
            }
    */
    getAllLabel() {
        let url = 'authorityLabel/getLabelList.do?labelGroupID=' + this.labelGroup.labelGroupID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.allLabelData = data.data
            }
        })
    }
    //选择用户拼接入this.allLabelData
    selLabel(label: any) {
        if (label.select == true) {
            for (let obj of this.allLabelData) {
                if (obj.labelID == label.labelID) {
                    obj.select = false
                }
            }
        } else {
            for (let obj of this.allLabelData) {
                if (obj.labelID == label.labelID) {
                    obj.select = true
                }
            }
        }
    }

    //获取所有标签分类下数据
    getLabelInKind(datas: any) {
        this.labelCheckbox = []
        let url = 'authorityLabel/getLabelByLabelGroupID.do?'
        let param = 'labelKind=' + datas
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.LabelInKind = data.data
                for (let label of this.LabelInKind) {
                    let obj = {}
                    obj['labelName'] = label.labelName
                    obj['labelID'] = label.labelID
                    obj['select'] = label.select
                    this.labelCheckbox.push(obj)
                }
            }
            //判断已有的checkbox值打上勾
            for (let tabs of this.allLabelData) {
                for (let tab of this.labelCheckbox) {
                    if (tabs.labelName == tab.labelName && tabs.select == true) {
                        tab.select = true
                    }
                }
            }
            this.checkdatas = this.labelCheckbox
        })
    }

    //选中标签分类
    selectedLi(name: any) {
        this.labelCheckbox = []
        this.selNavTabstory = name
        this.getLabelInKind(name)

    }

    //获取功能授权已有数据
    getPrivilege() {
        for (let check of this.checkboxData) {
            check.select = false
        }
        if (this.labelGroup.labelGroupID != undefined) {
            let labelGroup = this.labelGroup
            let url = 'authorityLabel/getPrivilegeByLabelGroupID.do?labelGroupID=' + this.labelGroup.labelGroupID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data.code == '000000') {
                    this.labelGroup = labelGroup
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
                swal("保存成功", "", "success");
            } else {
                swal("保存失败", data.message, "error")
            }
        })
    }

    //移除标签
    getRemoveRow(datas: any) {
        let curThis = this
        swal({
            title: '确认移除该标签？',
            // text: "You will not be able to recover this imaginary file!",
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-danger",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
                if (isConfirm) {
                    let url = 'authorityLabel/removeLabelFromLabelGroup.do?'
                    let params = 'labelGroupID=' + curThis.labelGroup.labelGroupID + '&arrayID=' + datas.labelID
                    curThis.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                        if (data.code == '000000') {
                            swal("移除成功", "", "success");
                            curThis.changes.emit(curThis.labelGroup)
                        } else {
                            swal("移除失败", data.message, "error")
                        }
                    })
                } else {
                    return
                }
            });
    }
}