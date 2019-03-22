import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { SimpleNavComponent } from '../../../core/simpNav/component/simple-nav.component'
declare let config: any;
declare var toastr: any;
declare var $: any
declare var swal: any

@Component({
    selector: 'cmdb-authority',
    templateUrl: './../view/cmdb-authority.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbAuthorityComponent implements OnChanges {

    //显示tab内页
    show: string = '1'


    //
    //页面高度
    pageHeight: string
    tabHeight: number
    //nav是否显示搜索框 传给nav子
    SearchShowOrNot: boolean = false

    //组织管理数据
    selectOrgID: string = ''
    //组织下用户 传给子
    userInOrg: Array<any> = []
    //新建组织编辑组织
    saveNewOrEditSys: any = {}
    newOrEditSysState: string = ''
    //选中树节点信息
    treeSelNode: any = {}
    //提醒树刷新
    treeChange: number = 0

    //角色管理数据
    //当前选中角色
    selectRole: any = {}
    roleData: Array<any> = []
    rolePars: Array<any> = ['roleName', 'roleID']
    newOrEditRoleState: string = ''
    saveNewOrEditRole: any = {}
    //角色下用户数据
    userData: Array<any> = []
    //全部用户数据
    allUserData: Array<any> = []
    //角色下标签组数据
    tabData: Array<any> = []
    //全部标签组数据
    allTabData: Array<any> = []
    //角色下属性组数据
    attrData: Array<any> = []
    //全部属性组数据
    allAttrData: Array<any> = []
    //角色下关系组数据
    relaData: Array<any> = []
    //全部关系组数据
    allRelaData: Array<any> = []


    //标签管理数据
    //nav中所有标签分组
    //当前选中标签组
    selectTab: any = {}
    labelData: Array<any> = []
    labelPars: Array<any> = ['labelGroupName', 'labelGroupID']
    newOrEditTabState: string = ''
    saveNewOrEditTab: any = {}
    //全部标签数据Label
    allLabelData: Array<any> = []
    //当前组下标签数据
    labelsData: Array<any> = []


    //标签库数据
    //所有标签分类 发给nav子
    allLabelKind: Array<any> = [{
        labelKindName: '系统标签',
        labelKindID: '系统标签'
    }, {
        labelKindName: '应用标签',
        labelKindID: '应用标签'
    }, {
        labelKindName: '自定义标签',
        labelKindID: '自定义标签'
    }, {
        labelKindName: '消费组标签',
        labelKindID: '消费组标签'
    }]
    allLabelPars: Array<any> = ['labelKindName', 'labelKindID']
    //当前选中标签分类
    selectKind: any = {}
    //当前标签分类下标签数据 传给子
    LabelInKind: Array<any> = []




    constructor(private CmdbService: CmdbService) { }

    ngOnInit() {
        // 页面监听
        this.tabHeight = document.documentElement.clientHeight - 155

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = (document.documentElement.clientHeight - 90) + 'px'
                this.tabHeight = document.documentElement.clientHeight - 155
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
        //初始化获取全部用户信息 默认显示第一个用户
        let url = 'authorityRole/getRoleList.do?keyword=' + ''
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.roleData = data.data
                this.selectRole = this.roleData[0]
                this.getUserInRole(this.roleData[0])
                this.getAttrInRole(this.roleData[0])
                this.getTabInRole(this.roleData[0])
                this.getRelaInRole(this.roleData[0])
                this.getUserInRole('')
                this.getAttrInRole('')
                this.getTabInRole('')
                this.getRelaInRole('')
            }
        })
        //初始化获取全部标签组信息 默认显示第一个标签组信息
        let url2 = 'authorityLabel/getLabelGroupList.do?keyword=' + ''
        this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
            if (data['code'] == '000000') {
                this.labelData = data.data
                this.selectTab = this.labelData[0]
                this.getLabelInGroup('')
                this.getLabelInGroup(this.labelData[0])
            }
        })

        //初始化获取全部标签分组信息 默认显示第一个标签分组信息
        let url3 = 'authorityLabel/getLabelByLabelGroupID.do?'
        let param = 'labelKind=系统标签'
        this.CmdbService.postDataByFullUrl(url3, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.LabelInKind = data.data
                this.selectKind = {
                    labelKindName: '系统标签',
                    labelKindID: '系统标签'
                }
            }
        })


    }
    ngOnChanges() {

    }
    //组织管理start
    //选择组织树节点 取当前组织下角色信息 传给子
    getUserInOrg(id: string) {
        this.selectOrgID = id
        console.log("ooooooooo===="+this.selectOrgID)
        let url = 'user/getUserByOrgID.do?organizationID=' + id
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.userInOrg = data.data
            }
        })

    }
    //组织增删改查
    newOrEditSys(ind: number) {
        this.saveNewOrEditSys = {}
        ind == 1 ? this.newOrEditSysState = '新建' : this.newOrEditSysState = '编辑'
        console.log(this.treeSelNode)
        if (JSON.stringify(this.treeSelNode) == "{}") {
            toastr["warning"]('请先选择组织节点');
            return
        } else {
            $("#newOrEditSys").modal('show')
            if (ind == 1) {
                this.saveNewOrEditSys = {
                    name: '',
                    organizationKind: '',
                    organizationCode: '',
                    parent: this.treeSelNode.id
                }
            } else {
                this.saveNewOrEditSys = {
                    name: this.treeSelNode.text,
                    organizationKind: this.treeSelNode.original.organizationKind,
                    organizationCode: this.treeSelNode.original.organizationCode,
                    id: this.treeSelNode.id,
                    parent: this.treeSelNode.parent
                }
            }
        }
    }

    saveSys() {
        let url = ''
        let param = ''
        if (this.saveNewOrEditSys.name == '') {
            toastr["warning"]('组织名不可为空', '提示：');
            return
        }
        if (this.newOrEditSysState == '新建') {
            url = 'authorityOrg/addOrganization.do?'
            param = 'organizationName=' + this.saveNewOrEditSys.name + '&parentID=' + this.saveNewOrEditSys.parent + '&organizationKind=' + this.saveNewOrEditSys.organizationKind + '&organizationCode=' + this.saveNewOrEditSys.organizationCode
        } else {
            url = 'authorityOrg/modifyOrganization.do?'
            param = 'organizationName=' + this.saveNewOrEditSys.name + '&organizationKind=' + this.saveNewOrEditSys.organizationKind + '&organizationCode=' + this.saveNewOrEditSys.organizationCode + '&organizationID=' + this.saveNewOrEditSys.id + '&parentID=' + this.saveNewOrEditSys.parent
        }
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                this.treeChange = Math.random()
                this.saveNewOrEditSys = {}
                $('#newOrEditSys').modal('hide')
                swal("保存成功", "", "success");
            } else {
                swal("保存失败", data.message, "error")
            }
        })
    }
    deleteSys() {
        if (JSON.stringify(this.treeSelNode) == "{}") {
            toastr['warning']('请先选择组织节点', '提示：')
            return
        }
        let curThis = this
        swal({
            title: '是否删除该组织？',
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
                    let url = 'authorityOrg/deleteOrganization.do?organizationID=' + curThis.treeSelNode.id
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data.code == '000000') {
                            curThis.treeChange = Math.random()
                            swal("删除成功", "", "success");
                            curThis.treeChange = Math.random()
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }
    //获取树选中节点
    getTreeSelNode(datas: any) {
        this.treeSelNode = datas
    }
    //组织管理over


    //角色管理start
    //获取role下四个tab数据
    getInfoInRole(data: any) {
        this.selectRole = data
        // this.getRoleData('')
        this.getUserInRole(data)
        this.getAttrInRole(data)
        this.getTabInRole(data)
        this.getRelaInRole(data)
    }
    //查询所有角色 param keyword 给子nav
    getRoleData(keyword?: string) {
        let url = ''
        let param = ''
        if (keyword && keyword != '') {
            url = 'authorityRole/getRoleList.do?'
            param = keyword
        } else {
            url = 'authorityRole/getRoleList.do?'
            param = '';
        }
        this.CmdbService.postDataByFullUrl(url, 'keyword=' + param).subscribe(data => {
            if (data['code'] == '000000') {
                this.roleData = data.data
            }
        })
    }
    //查询角色下用户 param roleID 给子table
    getUserInRole(info: any) {
        this.selectRole = info
        let url = ''
        if (info == '') {
            url = 'authorityRole/getUserByRoleID.do?roleID=' + ''
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allUserData = data.data
                }
            })
        } else {
            url = 'authorityRole/getUserByRoleID.do?roleID=' + info.roleID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.userData = data.data
                    for (let users of this.userData) {
                        if (users.sex == 'man') {
                            users.sex = '男'
                        } else if (users.sex == 'woman') {
                            users.sex = '女'
                        }
                    }
                }
            })
        }
    }
    //增删改角色 1 新建 2 编辑
    newOrEditRole(ind: number) {
        if (ind == 1) {
            this.newOrEditRoleState = '新建'
            this.saveNewOrEditRole['roleName'] = ''
            this.saveNewOrEditRole['comment'] = ''
        } else {
            if (this.selectRole.roleName == '超级管理员') {
                toastr["warning"]('超级管理员不可编辑', '提示：');
                return
            }
            this.newOrEditRoleState = '编辑'
            console.log(this.selectRole)
            this.saveNewOrEditRole['roleID'] = this.selectRole.roleID
            this.saveNewOrEditRole['comment'] = this.selectRole.comment
            this.saveNewOrEditRole['roleName'] = this.selectRole.roleName
        }
        $('#newOrEditRole').modal('show');
    }

    deleteRole() {
        if (this.selectRole.roleName == '超级管理员') {
            toastr["warning"]('超级管理员不可删除', '提示：');
            return
        }
        let curThis = this
        swal({
            title: '确认要删除该角色吗？',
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
                    let url = 'authorityRole/deleteRole.do?roleID=' + curThis.selectRole.roleID
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除成功", "", "success");
                            let url = 'authorityRole/getRoleList.do?keyword=' + ''
                            curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                                if (data['code'] == '000000') {
                                    curThis.roleData = data.data
                                    curThis.selectRole = curThis.roleData[0]
                                    curThis.getUserInRole(curThis.roleData[0])
                                    curThis.getAttrInRole(curThis.roleData[0])
                                    curThis.getTabInRole(curThis.roleData[0])
                                    curThis.getRelaInRole(curThis.roleData[0])
                                }
                            })


                        } else {
                            swal("删除失败", data.message, "error");

                        }
                    })
                } else {
                    return
                }
            })
    }
    cancel(ind: number) {
        if (ind == 1) {
            this.saveNewOrEditRole = {}
        } else if (ind == 2) {
            this.saveNewOrEditTab = {}
        } else if (ind == 3) {
            this.saveNewOrEditSys = {}
        }
    }
    saveRole() {
        if (this.saveNewOrEditRole['roleName'] == '') {
            toastr["warning"]('角色名称不可为空', '提示：');
            return
        }
        let url = ''
        if (this.newOrEditRoleState == '新建') {
            url = 'authorityRole/addRole.do?'
        } else {
            url = 'authorityRole/modifyRole.do?'
        }
        this.CmdbService.postDataByFullUrl(url, 'roleInfo=' + JSON.stringify(this.saveNewOrEditRole)).subscribe(data => {
            if (data['code'] == '000000') {
                swal("保存成功", "", "success");
                this.getRoleData()
                $('#newOrEditRole').modal('hide')
                this.selectRole = JSON.parse(JSON.stringify(this.saveNewOrEditRole))
                console.log(this.selectRole)
                this.getInfoInRole(this.selectRole)
            } else {
                swal("保存失败", data.message, "error")

            }
        })
    }

    //查询所有标签组param roleID 给子table
    getTabInRole(info: any) {
        let url = ''
        if (info == '') {
            url = 'authorityRole/getLabelGroupListByRoleID.do?roleID=' + ''
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allTabData = data.data
                }
            })
        } else {
            url = 'authorityRole/getLabelGroupListByRoleID.do?roleID=' + info.roleID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.tabData = data.data
                }
            })
        }
    }

    //查询所有属性组param roleID 给子table
    getAttrInRole(info: any) {
        let url = ''
        if (info == '') {
            url = 'authorityRole/getAttributeGroupListByRoleID.do?roleID=' + ''
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allAttrData = data.data
                }
            })
        } else {
            url = 'authorityRole/getAttributeGroupListByRoleID.do?roleID=' + info.roleID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.attrData = data.data
                }
            })
        }
    }
    //查询所有关系组param roleID 给子table
    getRelaInRole(info: any) {
        let url = ''
        if (info == '') {
            url = 'authorityRole/getRalationshipGroupListByRoleID.do?roleID=' + ''
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allRelaData = data.data
                }
            })
        } else {
            url = 'authorityRole/getRalationshipGroupListByRoleID.do?roleID=' + info.roleID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.relaData = data.data
                }
            })
        }
    }

    //角色管理over



    //标签管理start
    //获取所有标签组列表 参数：keyword
    getLabelData(keyword?: string) {
        let url = ''
        let param = ''
        if (keyword && keyword != '') {
            url = 'authorityLabel/getLabelGroupList.do?'
            param = keyword
        } else {
            url = 'authorityLabel/getLabelGroupList.do?'
            param = ''
        }
        this.CmdbService.postDataByFullUrl(url, 'keyword=' + param).subscribe(data => {
            if (data['code'] == '000000') {
                this.labelData = data.data
            }
        })
    }

    //获取分组下所有标签 labelGroupID
    getLabelInGroup(info: any) {
        this.selectTab = info
        let url = ''
        if (info == '') {
            url = 'authorityLabel/getLabelByLabelGroupID.do?labelGroupID=' + ''
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.allLabelData = data.data
                }
            })
        } else {
            url = 'authorityLabel/getLabelByLabelGroupID.do?labelGroupID=' + info.labelGroupID
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data['code'] == '000000') {
                    this.labelsData = data.data
                }
            })
        }
    }
    //新建编辑标签组
    newOrEditTab(ind: number) {
        if (ind == 1) {
            this.newOrEditTabState = '新建'
            this.saveNewOrEditTab['labelGroupName'] = ''
            this.saveNewOrEditTab['description'] = ''
        } else {
            this.newOrEditTabState = '编辑'
            this.saveNewOrEditTab['labelGroupID'] = this.selectTab.labelGroupID
            this.saveNewOrEditTab['description'] = this.selectTab.description
            this.saveNewOrEditTab['labelGroupName'] = this.selectTab.labelGroupName
        }
        $('#newOrEditTab').modal('show');
    }
    //保存新建编辑标签组
    saveTab() {
        if (this.saveNewOrEditTab.labelGroupName == '') {
            toastr["warning"]('标签组名不能为空', '提示：');
            return
        }
        let url = ''
        if (this.newOrEditTabState == '新建') {
            url = 'authorityLabel/addLabelGroup.do?'
        } else {
            url = 'authorityLabel/modifyLabelGroup.do?'
        }
        // this.selectTab = this.saveNewOrEditTab
        this.CmdbService.postDataByFullUrl(url, 'labelGroupInfo=' + JSON.stringify(this.saveNewOrEditTab)).subscribe(data => {
            if (data['code'] == '000000') {
                swal("保存成功", "", "success");
                this.getLabelData()
                $('#newOrEditTab').modal('hide')
                this.getLabelInGroup(this.selectTab)
            } else {
                swal("保存失败", data.message, "error")

            }
        })
    }
    //删除标签组
    deleteTab() {
        let curThis = this
        swal({
            title: '确定删除此标签组吗？',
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
                    let url = 'authorityLabel/deleteLabelGroup.do?labelGroupID=' + curThis.selectTab.labelGroupID
                    curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                        if (data['code'] == '000000') {
                            swal("删除成功", "", "success");
                            let url = 'authorityLabel/getLabelGroupList.do?keyword=' + ''
                            curThis.CmdbService.getDataByFullUrl(url).subscribe(data => {
                                if (data['code'] == '000000') {
                                    curThis.labelData = data.data
                                    curThis.selectTab = curThis.labelData[0]
                                    curThis.getLabelInGroup(curThis.labelData[0].labelGroupID)
                                }
                            })
                        } else {
                            swal("删除失败", data.message, "error");
                        }
                    })
                } else {
                    return
                }
            });
    }

    //标签管理over


    //标签库start
    //查询标签分类
    getLabelInKind(datas: any) {
        let url = 'authorityLabel/getLabelByLabelGroupID.do?'
        let param = 'labelKind=' + datas.labelKindName
        if (datas.labelKindName != undefined) {
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    this.LabelInKind = data.data
                    this.selectKind = datas
                }
            })
        }
    }
    //标签库over

    showOrNot(ind: string) {
        this.show = ind
        if (ind == '2') {
            this.getInfoInRole(this.selectRole)
            this.getInfoInRole('')
            this.selectRole = this.roleData[0]
            this.SearchShowOrNot = true
        } else if (ind == '1') {
            this.getUserInOrg(this.selectOrgID)
            this.SearchShowOrNot = false
        } else if (ind == '3') {
            this.SearchShowOrNot = false
            this.getLabelInGroup(this.selectTab)
        } else {
            this.SearchShowOrNot = false
            this.selectKind = { labelKindName: '系统标签', labelKindID: '系统标签' }
            this.getLabelInKind(this.selectKind)
        }
    }
}