import { OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges, Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { AutoService } from '../auto-service.service'
import { CmdbService } from '../../../core/service/cmdb-service.service'
import { CodeMirrorComponent } from '../../../core/codeMirror/component/codeMirror.component'
import { sharedStylesheetJitUrl } from '@angular/compiler';
import { SimpleChange } from '@angular/core/src/change_detection/change_detection_util';
declare var $: any
declare var toastr: any;
declare var swal: any;
declare var config: any;
@Component({
    selector: 'auto-front-detail',
    templateUrl: './../view/auto-front-detail.component.html',
    styleUrls: ['../view/style.css']
})
export class AutoFrontDetailComponent implements OnInit {

    // 所选脚本id
    id: any;
    // 执行到那一步的ind
    stepInd: number = 0;


    // 查询 搜索机器列表
    keyword: string = '';
    // 查询 搜索脚本列表    
    shellKey: string = '';

    // 第一步
    //脚本分组
    groupInfo: string = '147'
    //全部脚本数据
    allShellData: Array<any> = []
    // 是否显示已选择机器div
    showMachine: boolean = false;
    //选中的脚本信息
    selectShell: any = {}
    //预选中脚本信息
    selectShellPre: any = {}
    //选中脚本的配置信息
    selectShellInfo: any = {}
    //脚本预览
    shellPreview: any = {}

    //AutoParamsInputComponent传来的脚本输入输出参数信息
    shellArgs: Array<any> = []
    shellOutputArgs: Array<any> = []


    //传给cron时间
    cronTime: string = '********'

    // 第二步
    //所有维护组 即机器分组
    machineGroup: Array<any> = []
    //选中机器分组
    selMachGp: string = '全部分组'
    machineGp: string = '0'
    //所有机器列表
    machineData: Array<any> = []
    //所选机器列表
    selectMachine: Array<any> = []
    //机器列表分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1
    totalRow: number = 1
    totalNumber: number
    findName: string = "";
    scriptDescription: string = ""
    // 第三步
    // 执行结果
    resultData: Array<any> = []

    // 给表传选择机器表头
    th: Array<any> = [
        {
            name: '机器名称',
            param: 'hostName'
        }, {
            name: 'IP',
            param: 'ip'
        }, {
            name: '所属系统',
            param: 'appSystem'
        }, {
            name: 'CI编号',
            param: 'ciCode'
        }
    ];
    // 给表传选择脚本 表头
    shellth: Array<any> = [
        {
            name: '脚本名称',
            param: 'name'
        }, {
            name: '脚本类型',
            param: 'type'
        }, {
            name: '执行账号',
            param: 'account'
        }, {
            name: '超时时长',
            param: 'timeout'
        }, {
            name: '描述',
            param: 'description'
        }
    ];

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private cmdbService: CmdbService,
        private autoService: AutoService
    ) {

    }

    // ngOnChanges(changes: SimpleChanges) {
    //     console.log(changes)
    // }

    ngOnInit() {
        this.id = this.route.params['value']['id']
        if (this.id != undefined && this.id != '') {
            //编辑任务
            let taskInfo = this.autoService.getTaskInfo()
            this.selectShell.name = taskInfo['scriptName']
            this.findName = taskInfo['scriptName']
            this.selectShell.type = taskInfo['scriptType']
            this.selectShell.content = taskInfo['scriptText']
            // this.selectShell.description = taskInfo['description']
            this.scriptDescription = taskInfo['description']
            this.selectShell.groupInfo = taskInfo['findType']
            this.selectShell.id = taskInfo['scriptID']
            this.selectShell.timeout = taskInfo['timeout']
            taskInfo['inputParamArr'] === null ? this.selectShellInfo.args = [] : this.selectShellInfo.args = taskInfo['inputParamArr']
            taskInfo['outputParamArr'] === null ? this.selectShellInfo.outputArgs = [] : this.selectShellInfo.outputArgs = taskInfo['outputParamArr']
            this.cronTime = taskInfo['runTime']

            this.selectMachine = this.autoService.getTaskSelMach()
        }

        this.groupInfo = '147' // 脚本分组
        this.getShellData() // 脚本列表
        // 机器分组
        this.machineGp = '0'
        this.getMachineGroup()
        this.searchMachine('0') //机器列表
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

    // 下一步 用数字统计执行到哪一步
    nextStep(id?: number) {
        console.log(this.cronTime)
        if (id == 0) {
            if (!this.selectShell || JSON.stringify(this.selectShell) == '{}') {
                toastr["warning"]('请选择执行的脚本', "提示：");
                return
            }
            for (let gp of this.machineGroup) {
                if (gp['maintainGroupID'] == this.machineGp) {
                    this.selMachGp = gp.groupName
                }
            }
        } else if (id == 1) {
            //保存并提交
            if (!this.selectMachine || JSON.stringify(this.selectMachine) == '{}') {
                toastr["warning"]('请选择机器', "提示：");
                return
            }
            // console.log(this.selectShellInfo)
            // console.log(this.shellArgs)
            let obj: any = {}
            // obj['findName'] = this.selectShell.name
            obj['findName'] = this.findName? this.findName:this.selectShell.name
            obj['findType'] = this.selectShell.groupInfoString
            obj['scriptID'] = this.selectShell.id
            obj['scriptName'] = this.selectShell.name
            // obj['scriptName'] = this.scriptName
            obj['scriptType'] = this.selectShell.type
            obj['scriptText'] = this.selectShell.content
            obj['inputParam'] = this.selectShellInfo.args
            obj['outputParam'] = this.selectShellInfo.outputArgs
            obj['runTime'] = this.cronTime
            obj['timeOut'] = this.selectShell.timeout
            obj['description'] = this.scriptDescription
            obj['pcList'] = this.selectMachine
            let url = 'autoFindInstance/addAutoFindInstance.do'
            let param = 'autoFindInstance=' + JSON.stringify(obj)
            this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == '000000') {
                    let id = data.data.id
                    //成功则调接口查看返回结果
                    let url2 = 'autoFindPCList/queryPCListByFindInstanceID.do?findInstanceID=' + id
                    this.cmdbService.getDataByFullUrl(url2).subscribe(datas => {
                        if (datas.code == '000000') {
                            // 执行结果数据
                            this.resultData = datas.data
                        } else {
                            swal("获取任务结果列表失败", data.message, "error");
                        }
                    })
                } else {
                    swal("提交失败", data.message, "error");
                }
            })
        }
        this.stepInd += 1
    }

    //最后一步完成清数据
    finish() {
        this.selectMachine = [] // 清选中机器列表】
        this.selectShell = {}
        this.selectShellInfo = {}

    }

    // 上一步
    preStep(ind?: number) {
        this.stepInd -= 1
    }



    // 第一步执行规则开始
    //获取脚本全部信息
    getShellData() {
        let url = 'autoFindInstance/queryAutoScript.do?'
        let param = 'groupInfo=' + this.groupInfo
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                // if (!this.selectShell.id || this.selectShell.id == '') {
                //     this.allShellData = data.data
                // } else {
                //     for (let script of data.data) {
                //         if (script.id == this.selectShell.id) {
                //             script.select = true
                //         } else {
                //             script.select = false
                //         }
                //     }
                this.allShellData = data.data
                // }
            }
        })
    }

    //table传来的选中脚本信息
    selectShellChange(row: any) {
        this.selectShellPre = row
        // console.log(row)
        // $('#chooseShell').modal('hide')
    }

    // 脚本预览
    preview(shell: any) {
        this.shellPreview = shell;
        $('#preview').modal('show')
    }
    // 获取 搜索脚本列表
    searchShell() {
        $('#chooseShell').modal('show')
        // console.log(this.shellKey)
    }

    //确认选择的脚本
    confirmShell() {
        this.selectShell = this.selectShellPre
        let url = 'autoFindInstance/queryAutoScriptByID.do?'
        let param = 'id=' + this.selectShell.id
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data['code'] == '000000') {
                this.selectShellInfo = data.data
            }
        })
    }
    // 第一步执行规则结束

    // 第二步选择机器开始
    //机器分组改变
    changeMachineGp(maintainGroupID: string) {
        this.selectPage = 1
        this.searchMachine(maintainGroupID)
    }
    //关键字改变
    searchMachByKey() {
        this.selectPage = 1
        this.searchMachine()
    }
    // 第二步查询 搜索机器列表
    searchMachine(maintainGroupID?: string) {
        if (maintainGroupID == undefined) {
            if (this.machineGp == undefined) {
                this.machineGp = '0'
            }
        } else {
            this.machineGp = maintainGroupID
        }
        let selectMachine: Array<any> = []
        selectMachine = this.selectMachine // 保存记录
        // console.log(maintainGroupID)
        // console.log(this.keyword)
        let url = 'autoFindPCList/queryAutoFindPCList.do?'
        let param = 'moduleName=主机&keyword=' + this.keyword + '&maintainGroupID=' + this.machineGp + '&pageSize=16&pageNum=' + this.selectPage
        this.cmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data.code == '000000') {
                this.curPage = data.data.currPage
                this.totalPage = data.data.pageCount
                this.selectPage = data.data.currPage
                this.totalRow = data.data.rowCount
                this.totalNumber = data.data.rowCount
                if (selectMachine != undefined && selectMachine.length != 0) {
                    let datas: Array<any> = data.data.resultSet
                    for (let selMach of selectMachine) {
                        for (let allMach of datas) {
                            if (selMach.ciCode == allMach.ciCode) {
                                allMach.select = true
                            }
                        }
                        this.machineData = datas
                    }
                } else {
                    this.machineData = data.data.resultSet
                }
            }else if(data.code == "000999") {
                toastr["error"](data.message, "提示")
            }
        })
    }

    //清空搜索框
    empty(event: any) {
        if (event.keyCode == '8' && this.keyword == '') {
            this.searchMachByKey()
        }
    }
    //获取所有机器分组 即维护组
    getMachineGroup() {
        this.machineGroup = [{
            maintainGroupID: '0',
            groupName: '全部分组'
        }, {
            maintainGroupID: '-1',
            groupName: '未分组机器'
        }]
        let url = 'maintainGroup/getMaintainGroupList.do?pageSize=999999'
        this.cmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                for (let group of data.data['resultSet']) {
                    this.machineGroup.push({
                        maintainGroupID: group.maintainGroupID,
                        groupName: group.groupName
                    })
                }
            }
        })
    }
    //机器列表页分页
    pageChange(selectPage: any) {
        this.selectPage = selectPage
        this.searchMachine();

    }

    //table传来的选中机器信息
    selectMachineChange(row: any) {
        let flag = false;
        if(row.select) {
            for(let item of this.selectMachine) {
                if(item.ciCide == row.ciCode) {
                    flag = true
                }
            }
            if(!flag) {
                this.selectMachine.push(row)
            }
        }else {
            //说明传过来的选项被取消选中了
            this.selectMachine = this.selectMachine.filter((val:any) => {
                return val.ciCode !== row.ciCode
            })
        }
        
        console.log(row)

       
    }
    // 查看已选机器
    viewMachine() {
        this.showMachine = true;
        console.log(this.selectMachine)
    }
    // 第二步结束

    toAuto() {
        window.open(config.urlAuto)
    }

    choseMachine(event: any) {
        this.selectShellPre = event
        this.confirmShell()
        $("#chooseShell").modal("hide")
        // alert('hehe')
    }
}
