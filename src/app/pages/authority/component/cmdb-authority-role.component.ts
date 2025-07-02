import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output ,ViewChild,TemplateRef} from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { NzFormatEmitEvent, NzTreeNode,NzTreeComponent ,NzModalService} from 'ng-zorro-antd';
declare let config: any;
declare var toastr: any;
declare var $: any
declare var swal: any

@Component({
    selector: 'cmdb-authority-role',
    templateUrl: './../view/cmdb-authority-role.component.html',
    styleUrls: ['../view/style.css']
})
export class CmdbAuthorityRoleComponent implements OnChanges {

    //显示tab内页
    show: string = '1'
    //父传入table四种数据
    @Input()
    userData: Array<any> = []
    @Input()
    tabData: Array<any> = []
    @Input()
    attrData: Array<any> = []
    @Input()
    relaData: Array<any> = []
    //父传入四种全部数据
    @Input()
    allUserData: Array<any> = []
    @Input()
    allTabData: Array<any> = []
    @Input()
    allAttrData: Array<any> = []
    @Input()
    allRelaData: Array<any> = []

    //传入当前role
    @Input()
    role: any = {}
    //获取全部用户信息
    allUsersData: Array<any> = []

    //传给table表头
    thData: Array<any> = []
    //传给table数据
    tableData: Array<any> = []

    //是否显示操作 0 编辑 1 删除
    doShow: Array<boolean> = [false, true]

    //复选框数据 
    checkTabData: Array<any> = []
    checkAttrData: Array<any> = []
    checkRelaData: Array<any> = []
    //暂存数据
    checkdatas: Array<any> = []

    //页面高度
    pageHeight: string
    tabHeight: number

    //btn文字
    btn1: string = '关联用户'

    //编辑用户
    newOrEditData: any = {}
    state: string = '编辑'
    //改动后通知父刷新数据
    @Output()
    changes: EventEmitter<any> = new EventEmitter<any>()

    //整理后所有用户
    allUser: Array<any> = []

    //组织树数据
    sysTreeData: any = []
    //整理后数据
    dataSysTree: Array<any> = []

    //当前选中叶子节点id
    treeSelNode: any = "";

    //当前选中叶子节点信息
    treeSelNodeInfo: any = {}

    //过滤keyword
    labelSearch: string = ''
    attrSearch: string = ''
    relaSearch: string = ''

    userName: string = '';

    constructor(private CmdbService: CmdbService,private modalService: NzModalService) { }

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
        this.showOrNot(1)
        this.showTree()
        // this.userNameList()
    }
    ngOnChanges() {
        this.allUser = []
        this.checkTabData = []
        this.checkAttrData = []
        this.checkRelaData = []
        this.userName = ''
        if (this.show == '1') {
            this.tableData = this.userData
        } else if (this.show == '2') {
            this.tableData = this.tabData
        } else if (this.show == '3') {
            this.tableData = this.attrData
        } else {
            this.tableData = this.relaData
        } 
        this.showOrNot(Number(this.show))
        this.getAllUser()

    }


    //获取角色下所有用户的关联情况
    /*
    {
                username: '用户名称',
                userid: '00',
                select: boolean
            }
    */
    getAllUser() {
        let url = 'user/getUserListByRoleID.do?roleID=' + this.role.roleID
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                this.allUsersData = data.data
            }
        })
    }

    //切换角色tab
    showOrNot(ind: number) {
        this.show = ind + ''
        if (ind == 1) {
            //用户关联
            this.btn1 = '关联用户'
            this.tableData = JSON.parse(JSON.stringify(this.userData))
            this.thData = [{
                name: '用户名称',
                value: 'loginname'
            }, {
                name: '姓名',
                value: 'username'
            }, {
                name: '性别',
                value: 'sex'
            }, {
                name: '手机',
                value: 'mobile'
            }, {
                name: '地址',
                value: 'address'
            }, {
                name: '邮箱',
                value: 'email'
            }, {
                name: '备注',
                value: 'comment'
            }]
        } else if (ind == 2) {
            //标签组授权
            this.labelSearch = ''
            this.btn1 = '授权标签组'
            this.checkTabData = []
            this.tableData = JSON.parse(JSON.stringify(this.tabData))
            //将标签所有数据转换格式{labelGroupName:名字,labelGroupID:3,select:false}
            for (let arr of this.allTabData) {
                let obj = {}
                obj['labelGroupName'] = arr['labelGroupName']
                obj['labelGroupID'] = arr['labelGroupID']
                obj['select'] = false
                this.checkTabData.push(obj)
            }
            //判断已有的checkbox值打上勾
            for (let tabs of this.tableData) {
                for (let tab of this.checkTabData) {
                    if (tabs.labelGroupName == tab.labelGroupName) {
                        tab.select = true
                    }
                }
            }
            this.checkdatas = this.checkTabData
            console.log(this.checkTabData)
            this.thData = [{
                name: '标签组名',
                value: 'labelGroupName'
            }, {
                name: '是否系统内置',
                value: 'isSystemDefined'
            }, {
                name: '描述',
                value: 'description'
            }, {
                name: '创建时间',
                value: 'createTime'
            }, {
                name: '创建人',
                value: 'createUser'
            }]
        } else if (ind == 3) {
            //属性组授权
            this.attrSearch = ''
            this.btn1 = '授权属性组'
            this.checkAttrData = []
            //将属性所有数据转换格式{attributesGroupName:名字,attributesGroupID:3,select:false}
            for (let arr of this.allAttrData) {
                let obj = {}
                obj['attributesGroupName'] = arr['attributesGroupName']
                obj['attributesGroupID'] = arr['attributesGroupID']
                obj['select'] = false
                this.checkAttrData.push(obj)
            }
            this.tableData = JSON.parse(JSON.stringify(this.attrData))
            //判断已有的checkbox值打上勾
            for (let tabs of this.tableData) {
                for (let tab of this.checkAttrData) {
                    if (tabs.attributesGroupName == tab.attributesGroupName) {
                        tab.select = true
                    }
                }
            }
            this.checkdatas = this.checkAttrData
            this.thData = [{
                name: '属性组名',
                value: 'attributesGroupName'
            }, {
                name: '是否系统内置',
                value: 'isSystemDefined'
            }, {
                name: '描述',
                value: 'description'
            }, {
                name: '创建时间',
                value: 'createTime'
            }, {
                name: '创建人',
                value: 'createUser'
            }]
        } else if (ind == 4) {
            //关系组授权
            this.relaSearch = ''
            this.btn1 = '授权关系组'
            this.checkRelaData = []
            //将关系所有数据转换格式{ralationshipGroupName:名字,ralationshipGroupID:3,select:false}
            for (let arr of this.allRelaData) {
                let obj = {}
                obj['ralationshipGroupName'] = arr['ralationshipGroupName']
                obj['ralationshipGroupID'] = arr['ralationshipGroupID']
                obj['select'] = false
                this.checkRelaData.push(obj)
            }
            this.tableData = JSON.parse(JSON.stringify(this.relaData))
            //判断已有的checkbox值打上勾
            for (let tabs of this.tableData) {
                for (let tab of this.checkRelaData) {
                    if (tabs.ralationshipGroupName == tab.ralationshipGroupName) {
                        tab.select = true
                    }
                }
            }
            this.checkdatas = this.checkRelaData
            this.thData = [{
                name: '关系组名',
                value: 'ralationshipGroupName'
            }, {
                name: '是否系统内置',
                value: 'isSystemDefined'
            }, {
                name: '描述',
                value: 'description'
            }, {
                name: '创建时间',
                value: 'createTime'
            }, {
                name: '创建人',
                value: 'createUser'
            }]
        }else if (ind == 5 ){
            this.searchRoleModel()
        }
    }

    //btn方法 1 2 3 4
    btnFun1() {
        if (this.show == '2') {
            //授权标签组
            $('#useringTab').modal('show')
        } else if (this.show == '3') {
            //授权属性组
            $('#useringAttr').modal('show')
        } else if (this.show == '4') {
            //授权关系组
            $('#useringRela').modal('show')
        } else {
            //关联用户
            $('#matchUser').modal('show')
            this.allUser = []
        }
    }
    //拼接关联用户数据及打勾已有数据
    // getMatchUser() {
    //拼接数据 得到所有用户复选框数据
    //     this.allUser = []
    //     for (let user of this.allUserData) {
    //         let obj = {}
    //         obj['username'] = user.username
    //         obj['userid'] = user.id
    //         obj['orgid'] = user.mainOrgID
    //         obj['selsct'] = false
    //         this.allUser.push(obj)
    //     }
    //     this.getUserInOrg()
    // }

    save() {
        let url = 'authorityRole/attachAuthorityToRole.do'
        let params = ''
        let checkdata = []
        if (this.show == '2') {
            //授权标签组
            for (let obj of this.checkTabData) {
                if (obj.select == true) {
                    checkdata.push(obj['labelGroupID'])
                }
            }
            params = 'roleID=' + this.role.roleID + '&type=label' + '&arrayID=' + checkdata
        } else if (this.show == '3') {
            //授权属性组
            for (let obj of this.checkAttrData) {
                if (obj.select == true) {
                    checkdata.push(obj['attributesGroupID'])
                }
            }
            params = 'roleID=' + this.role.roleID + '&type=attribute' + '&arrayID=' + checkdata
        } else if (this.show == '4') {
            //授权关系组
            for (let obj of this.checkRelaData) {
                if (obj.select == true) {
                    checkdata.push(obj['ralationshipGroupID'])
                }
            }
            params = 'roleID=' + this.role.roleID + '&type=ralationship' + '&arrayID=' + checkdata
        }
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data.code == '000000') {
                swal("保存成功", "", "success");
                this.changes.emit(JSON.parse(JSON.stringify(this.role)))
                $('#useringTab').modal('hide')
                $('#useringAttr').modal('hide')
                $('#useringRela').modal('hide')
            } else {
                swal("保存失败", data.message, "error")

            }
        })
    }

    cancel() {
        this.checkAttrData = []
        this.checkRelaData = []
        this.checkTabData = []
        if (this.show == '2') {
            this.checkTabData = this.checkdatas
        } else if (this.show == '3') {
            this.checkAttrData = this.checkdatas
        } else if (this.show == '4') {
            this.checkRelaData = this.checkdatas
        }
    }

    //获取组织下已有用户
    getUserInOrg() {
        this.allUser = []
        let url = 'user/getUserByOrgID.do?organizationID=' + this.treeSelNode + "&keyword=" + this.userName
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                //查到已有实用户改变this.alluser数据
                for (let user of data.data) {
                    let obj = {}
                    obj['username'] = user.username
                    obj['userid'] = user.id
                    obj['select'] = false
                    this.allUser.push(obj)
                }
                //allUser是显示的数据
                for (let allU of this.allUser) {
                    for (let curUser of this.userData) {
                        if (curUser.id == allU.userid) {
                            allU.select = true
                            break
                        }
                    }
                }
            }
        })
    }

    userNameList() {
        // let _this = this
        // if(this.treeSelNode) {
        //     Observable.fromEvent(
        //          document.getElementById("search-username"), 
        //          "keyup" 
        //         ).debounceTime(300).subscribe(e => {
        //             _this.getUserInOrg()
        //         })
        this.getUserInOrg()
        // this.allUser = this.allUser.filter(v => {
        //     return v.username.indexOf(this.userName) > -1
        // })
        // }
    }
        
    //选择用户拼接入this.allUsersData
    selUsers(user: any) {
        if (user.select == true) {
            for (let obj of this.allUsersData) {
                if (obj.userid == user.userid) {
                    obj.select = false
                }
            }
        } else {
            for (let obj of this.allUsersData) {
                if (obj.userid == user.userid) {
                    obj.select = true
                }
            }
        }
    }
    //保存关联用户
    saveMatchUser() {
        console.log(this.allUsersData)
        let arr = []
        for (let user of this.allUsersData) {
            if (user.select == true) {
                arr.push(user['userid'])
            }
        }
        let url = 'authorityRole/attachAuthorityToRole.do'
        let params = 'roleID=' + this.role.roleID + '&type=user&arrayID=' + arr
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data.code == '000000') {
                swal("保存成功", "", "success");
                $('#matchUser').modal('hide')
                this.changes.emit(this.role)
                this.allUser = []
            } else {
                swal("保存失败", data.message, "error")
            }
        })
    }
    //取消关联用户
    cancelMatchUser() {
        this.allUser = []
        $('#matchUser').modal('hide')
    }

    //组织树开始
    //刷新树
    refreshSysTree() {
        $('#jstree2').jstree(true).refresh();
    }



    //组织树增删改查
    //留位置


    //组织树数据
    showTree() {
        var curThis = this
        let url = 'authorityOrg/getOrganizationTree.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(response => {
            if (response["code"] == '000000') {
                let sysTreeData = response['data']
                curThis.traverse(sysTreeData)

                $('#jstree2').jstree({
                    'types': {
                        'default': {
                            'icon': false  // 删除默认图标
                        },
                    },
                    'core': {
                        'multiple': true,  // 可否多选
                        'data': this.dataSysTree, // 生成节点的数据，nodeData是后台返回的JSON数据
                        'dblclick_toggle': true   //允许tree的双击展开
                    }
                }).on("changed.jstree", function (data: any) {
                    // alert(data.instance.get_node(data.selected).text);   //存储当前选中的区域的名称
                    // alert($('#jsTree').jstree(true).get_selected(true)[0]);
                    curThis.treeSelNode = $('#jstree2').jstree(true).get_selected(true)[0].id
                    curThis.allUser = []
                    curThis.getUserInOrg()
                }).jstree()
            }
        })

        console.log(curThis.sysTreeData)
    }

    //组织树结构整理
    traverse(data: any) {
        let curThis = this
        data.forEach((value: any) => {
            let node = {};
            node["id"] = value["OrganizationID"];
            node["text"] = value["OrganizationName"];
            node["parent"] = value["ParentID"];
            // node["systemCode"] = value["node"]["ext"]["appSystemcode"];
            // node["computerId"] = value["node"]["ext"]["computerId"];
            // node["workerNodeId"] = value["node"]["ext"]["agentadress"];
            if (node["id"] == '1') {
                // node["state"] = '{ "opened" : true }';
                // node["state"] = '{ "selected" : true }';
                node["state"] = '{ "disabled" : false }';
            }
            // if (node["sysType"] == 'agent') {
            //     if (node["sysState"] == "1") {
            //         node["type"] = 'machine';
            //     } else if (node["sysState"] == "2") {
            //         node["type"] = 'waringMachine';
            //     } else {
            //         node["type"] = 'offlineMachine';
            //     }
            // } else {
            //     node["type"] = 'system';
            // }
            // if (node["parent"] == '1') {
            //     //只展开一级节点
            //     node["state"] = '{ "opened" : true }';
            // }
            curThis.dataSysTree.push(node);
            if (value["Children"] && value["Children"].length > 0) {
                this.traverse(value["Children"]);
            }
        })
    }
    //组织树over


    //移除XXX
    getRemoveRow(datas: any) {
        let tip = ''
        let type = ''
        let param = ''
        if (this.show == '1') {
            type = 'user'
            param = 'id'
            tip = '用户'
        } else if (this.show == '2') {
            type = 'label'
            param = 'labelGroupID'
            tip = '标签组'
        } else if (this.show == '3') {
            type = 'attribute'
            param = 'attributesGroupID'
            tip = '属性组'
        } else if (this.show == '4') {
            type = 'ralationship'
            param = 'ralationshipGroupID'
            tip = '关系组'
        }
        let curThis = this
        swal({
            title: '确认移除该' + tip + '?',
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
                    let url = 'authorityRole/removeAuthorityFromRole.do?'
                    let params = 'roleID=' + curThis.role.roleID + '&type=' + type + '&arrayID=' + datas[param]
                    curThis.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                        if (data.code == '000000') {
                            swal("移除成功", "", "success");
                            curThis.changes.emit(curThis.role)
                        } else {
                            swal("移除失败", data.message, "error")
                        }
                    })
                } else {
                    return
                }
            });
    }


    // 模型授权
    @ViewChild('nzTree') nzTree: NzTreeComponent;
    searchValue: string = '';
    // 模型树
    checkedKeys:any = [];
    expandDefault = true;
    nodes:any = []
 
    isVisible: boolean = false;
    checkList:any=[]
    saveTree(){
        let checkedNodeList=this.nzTree.getCheckedNodeList()
        console.log(checkedNodeList)
        if (checkedNodeList.length === 0) {
            return toastr["warning"](`请选择模型`);
          }

        this.checkList=[]
          let getCheckeds=(list:any)=>{
            list.forEach((item:any)=>{
                if(item.isLeaf){
                    this.checkList.push(item.origin)
                }else{
                    getCheckeds(item.children)
                }
            })
          }
          getCheckeds(checkedNodeList)
          console.log(this.checkList)
        this.isVisible = true;
    }
    getTree(){
        let url = 'module/getModuleList.do' 
        // let url = 'module/getModuleList.do?keyword=' + this.searchValue
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data.code == '000000') {
                let getItems = (data:any,parentName:any)=>{
                    let children = [];
                    if(data.Children && data.Children.length ) {
                        children=data.Children.map((item: any) => {
                            let path=`${parentName}/${item.moduleName||item.CategoryName||item.ParentCategoryName}`
                           return getItems(item,path.split('(')[0]);
                       })
                    }
                    let nodeData={
                        title: data.moduleName||data.CategoryName||data.ParentCategoryName,
                        key: data.moduleID||data.CategoryID||data.ParentCategoryID,
                        path: parentName,
                        children: children,
                        isLeaf: !data.Children,
                        ...data,
                    }
                    // 解决树 id 重复问题
                    if(data.CategoryID){
                        nodeData.key=`CategoryID${data.CategoryID}`
                    }else if(data.ParentCategoryID){
                        nodeData.key=`ParentCategoryID-${data.ParentCategoryID}`
                    }else{
                        nodeData.key=data.moduleID
                    }
                    return nodeData
                };
                this.nodes = data.data.map((item: any) => {
                    let parentName = item.moduleName||item.CategoryName||item.ParentCategoryName;
                    return new NzTreeNode(getItems(item,parentName.split('(')[0]));
                });
            } else {
                swal("获取模型树失败", data.message, "error")
            }
        })
    }
    
    handleCancel(): void {
        this.isVisible = false;
    }
    isOkLoading: boolean = false;
    handleOk(){
        this.isOkLoading= true;
        this.role.roleID
        let url = `authorityRole/saveRoleModel.do`
        let formData = new FormData();
        formData.append('roleId', this.role.roleID);
        formData.append('moduleIDs', this.checkList.map((res:any)=>res.moduleID).join());

        // let moduleIDs=this.checkList.map((res:any)=>res.moduleID)
        // let params = {roleId:this.role.roleID,moduleIDs}
        this.CmdbService.postFileByFullUrl(url, formData ).subscribe(data => {

        this.isOkLoading= false
        if (data.code == '000000') {
            swal("保存成功", "", "success");
            this.handleCancel()
        } else {
            swal("保存失败", data.message, "error")
        }
        })
    }

    modelList:any=[]
    searchRoleModel(){
        this.CmdbService.getDataByFullUrl(`authorityRole/searchRoleModel.do?roleId=${this.role.roleID}`, ).subscribe(data => {
            if (data.code == '000000') {
                console
                this.modelList=data.data
                this.checkedKeys = this.modelList.map((res:any)=>res.moduleId)
                this.getTree()
            }
        })
    }
}