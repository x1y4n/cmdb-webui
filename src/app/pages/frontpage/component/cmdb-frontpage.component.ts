import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, enableProdMode, ComponentFactoryResolver } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { NgSwitch } from '@angular/common';
import { Observable } from 'rxjs/Observable';
import { CmdbTableComponent } from '../../../core/table/component/cmdb-table.component'
import { CmdbGuageComponent } from '../../../core/chart/component/cmdb-guage.component'
import { CmdbPieChartComponent } from '../../../core/chart/component/cmdb-pie-chart.component'
import { CmdbFullPieChartComponent } from '../../../core/chart/component/cmdb-fullpie-chart.component'
import { CmdbLineComponent } from '../../../core/chart/component/cmdb-line-chart.component'
import { CmdbDashboardComponent } from '../../../core/chart/component/cmdb-dashboard.component'

enableProdMode();

declare var $: any;
declare var toastr: any;
declare var config: any;
declare var swal: any;

@Component({
    selector: 'front-page',
    templateUrl: './../view/cmdb-frontpage.component.html',
    styleUrls: ['./style.css']
})
export class CmdbFrontPageComponent implements OnInit, OnChanges {
    constructor(private CmdbService: CmdbService, private router: Router) { }


    //配置资源占比饼数据
    mainData: Array<any> = []

    //配置统计图数据
    xDatas: Array<any> = []
    series1s: Array<any> = []
    series2s: Array<any> = []
    chartDate: Array<any> = []

    //配置趋势数据
    legend: Array<any> = ["主机", "服务器", "应用系统"]
    series3s: Array<any> = []

    //配置总数
    all: string = ''

    //上传完后发送标记给父刷新table
    @Output()
    uploadFlag: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    anyPcSelect: EventEmitter<any> = new EventEmitter<any>()

    @Output()
    anyHostSelect: EventEmitter<any> = new EventEmitter<any>()

    //今日入库
    today: string = ''
    
    //准确率
    accuracyRate: string = ''

    //自动化率
    automationRate: string = ''

    //配置动态
    tableDatas: Array<any> = []

    data1: Array<any> = []
    data2: Array<any> = []
    //部分待认领
    typedatas: Array<any> = []

    

    //pc待认领
    pcDatas: Array<any> = []

    //host待认领
    hostDatas: Array<any> = []

    //切换tab页面
    show: number = 2; //初始化为ci页面

    showChangeLabelDiv: number

    //pc全选
    allPcCheck: boolean = false

    //Host全选
    allHostCheck: boolean = false

    isOpenAppSys: boolean = false;

    //选中的认领id
    selmtID: Array<any> = []

     //所选维护组id
     selMainID: string = ''

     

    //所属维护组为多个时
    mainMGroup: Array<any> = []

    // height: number

    ngOnInit() {
        this.getMaintainPie()
        this.getLineCharts()
        this.getLineCharts2()
        this.getDashChart()
        this.getTables()
        this.getTable()
        this.getPcTable()
        this.getHostTable()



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

        


        // Observable.fromEvent(window, 'resize')
        //     .debounceTime(100) // 以免频繁处理
        //     .subscribe((event) => {
        //         // 这里处理页面变化时的操作
        //         // console.log('ddd' + document.documentElement.clientHeight );
        //         // this.height = document.documentElement.clientHeight * 0.4
        //     });

    }
    //取配置资源占比饼数据
    getMaintainPie() {
        let url = 'warehouse/countWarehouseInstance.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.mainData = [
                    { name: '已认领', value: data["data"]['maintain'] },
                    { name: '未认领', value: data["data"]['notMaintain'] }
                ]
            } else {
                toastr["error"](data['message'], '提示：');
            }
        });
    }

    //取第配置统计数据
    getLineCharts() {
        let url = 'warehouse/analyzeObject.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                let xDatas = []
                let series1s = []
                let series2s = []
                let chartDate = []
                // for(let i =0;i<=29;i++){
                    chartDate.push(data['data'][29])
                    chartDate.push(data['data'][18])
                    chartDate.push(data['data'][32])
                    chartDate.push(data['data'][37])
                    chartDate.push(data['data'][34])
                    chartDate.push(data['data'][39])
                    chartDate.push(data['data'][16])
                    chartDate.push(data['data'][13])
                    chartDate.push(data['data'][37])
                    chartDate.push(data['data'][8])
                    chartDate.push(data['data'][0])
                    chartDate.push(data['data'][25])
                    chartDate.push(data['data'][3])
                    chartDate.push(data['data'][26])
                    chartDate.push(data['data'][19])
                // }
                this.chartDate = chartDate;
                console.log("真好啊，你好")
                console.log(this.chartDate)
                for (let datas of chartDate) {
                    xDatas.push(datas['moduleName'])
                    series1s.push(datas['instance']['maintain'])
                    series2s.push(datas['instance']['notMaintain'])
                }
                this.xDatas = xDatas;
                this.series1s = series1s;
                this.series2s = series2s;
                console.log(this.xDatas)
                console.log(this.series1s)
                console.log(this.series2s)
            } else {
            }
        });
    }

    //获取配置趋势数据 折线图
    getLineCharts2() {
        let url = 'warehouse/getConfigTrend.do'
        let param = 'typeName=' + JSON.stringify(this.legend)
        this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
            if (data["code"] == "000000") {
                this.series3s = data.data
            } else {
            }
        });
    }

    //获取配置总数 今日入库 仪表盘
    getDashChart() {
        let url = 'warehouse/getConfigCount.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.all = data.data.all
                this.today = data.data.today
                this.accuracyRate = data.data.accuracyRate
                this.automationRate = data.data.automationRate
            } else {
            }
        });
    }

    //获取配置动态
    getTables() {
        let url = 'warehouse/getLastestConfigRecord.do?size=8'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.tableDatas = data.data
                for (let row of data.data) {
                    if (row.description.charAt(row.description.length - 1) == '，') {
                        row.description = row.description.substr(0, row.description.length - 1);
                    }

                }
            } else {
            }
        });
    }

    shareModal(res: string ){
       $("#shareModal").modal('show')
       if(res =='PC服务器'){
        this.show = 1
       }else{
        this.show = 2
       }
    }

    //获取部分待认领
    getTable() {
        let url = 'warehouse/oneShouldClaim.do?'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                var curThis = this
                curThis.typedatas = []
               let datas = data['data']
               if(datas){
                   if(datas.pc && datas.pc.resultSet && datas.pc.resultSet.length > 0){
                       datas.pc.resultSet.forEach((item: any)=>{
                        const pcItem = {'name':item.名称, 'type':item.类型,'time':item.时间, 'person':item.人员, 'ciCode':item.ciCode}
                        curThis.typedatas.push(pcItem)
                       })
                   }
                   if(datas.host && datas.host.resultSet && datas.host.resultSet.length > 0){
                       datas.host.resultSet.forEach((item: any) =>{
                        const hostItem = {'name':item.名称, 'type':item.类型,'time':item.时间, 'person':item.人员, 'ciCode':item.ciCode}
                        curThis.typedatas.push(hostItem)
                      })
                   }
               }
              
               console.log(curThis.typedatas);

            } else {
            }
        });
    }


    //获取pc待认领
    getPcTable(){
        let url = 'warehouse/oneShouldClaim.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.pcDatas = data['data']['pc']['resultSet']
            } else {
            }
        });
    }

    //获取host待认领
    getHostTable(){
        let url = 'warehouse/oneShouldClaim.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.hostDatas = data['data']['host']['resultSet']
            } else {
            }
        });
    }


    showOrNot(state: number){
        this.show = state
    }

    //Host全选
    selectHostAll() {
        if (this.allHostCheck) {
            for (let datas of this.hostDatas) {
                datas.select = true
                this.anyHostSelect.emit(true)
            }
        } else {
            for (let datas of this.hostDatas) {
                datas.select = false
                this.anyHostSelect.emit(false)
            }
        }
    }

    changeSelHost() {
        for (let data of this.hostDatas) {
            if (data.select) {
                this.anyHostSelect.emit(true)
                return
            }
        }
        this.anyHostSelect.emit(false)
    }

    //host点击认领
    setMaintainGroupHost(index: number){
        this.selmtID = []
        let arr: Array<any> = []
        for (let datas of this.hostDatas) {
            if (datas.select) {
                arr.push(datas.InstanceID)
            }
        }
        this.selmtID = arr

        let curThis = this
        if (this.selmtID.length == 0) {
            toastr["warning"]('请勾选需要认领的CI', '提示：');
            return
        }
        
        this.addWindowMask();
        this.showChangeLabelDiv = index;

        
        let url2 = 'maintainGroupMember/getMaintainGroup.do'
        this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
            if (data['code'] == '000000') {
                this.mainMGroup = data['data']
            }else {
                swal("认领失败", data.message, "error")
            }
        })
    }

    //添加遮罩层
    addWindowMask() {
        let ngthis = this;
        let mask = '<div id="windowMask" unselectable="on" style="display:display;background:#000;filter:alpha(opacity=10);opacity:0.3;left:0px;top:0px;position:fixed;height:100%;width:100%;overflow:hidden;z-index:10000;"></div>';
        $('body').append(mask);
        $('#windowMask').on('click', function () {
            $('#windowMask').remove();
            ngthis.showChangeLabelDiv = -1;
        })
    }


    //pc全选
    selectPcAll() {
        if (this.allPcCheck) {
            for (let datas of this.pcDatas) {
                datas.select = true
                this.anyPcSelect.emit(true)
            }
        } else {
            for (let datas of this.pcDatas) {
                datas.select = false
                this.anyPcSelect.emit(false)
            }
        }
    }

    changeSelPc() {
        for (let data of this.pcDatas) {
            if (data.select) {
                this.anyPcSelect.emit(true)
                return
            }
        }
        this.anyPcSelect.emit(false)
    }

    //pc点击认领
    setMaintainGroupPc(index: number){
        this.selmtID = []
        let arr: Array<any> = []
        for (let datas of this.pcDatas) {
            if (datas.select) {
                arr.push(datas.InstanceID)
            }
        }
        this.selmtID = arr

        let curThis = this
        if (this.selmtID.length == 0) {
            toastr["warning"]('请勾选需要认领的CI', '提示：');
            return
        }
        
        this.addWindowMask();
        this.showChangeLabelDiv = index;

        let url2 = 'maintainGroupMember/getMaintainGroup.do'
        this.CmdbService.getDataByFullUrl(url2).subscribe(data => {
            if (data['code'] == '000000') {
                this.mainMGroup = data['data']
            }else {
                swal("认领失败", data.message, "error")
            }
        })
    }

    appSystemID: number;
    chooseMaintain(id: number, maintainID: string) {
        // alert(id)
        this.appSystemID = id
        this.selMainID = maintainID
    }

    //选择所属的维护圈子
    chooseGroup(id: string) {
        this.selMainID = id;
        this.isOpenAppSys = !this.isOpenAppSys;
    }

    cancelGroup(){
        this.selMainID=''
        $('#windowMask').remove();
        this.showChangeLabelDiv = -1;
    }

    //保存所属的维护圈
    saveGroup() {
        let url = 'warehouse/setMaintainGroup.do?maintainGroupID=' + this.selMainID + '&appSystemID=' + this.appSystemID
        let params = 'instanceID=' + this.selmtID
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                swal("认领成功", "", "success");
                //提醒父组件重新发请求获取数据
                this.uploadFlag.emit(Math.random())
                this.selmtID = []
                this.selMainID = ''
                $('#shareModal').modal('hide')
                $('.modal-backdrop').remove()
            } else {
                swal("认领失败", data.message, "error");
            }
        })
        $('#windowMask').remove();
        this.showChangeLabelDiv = -1;

    }



    ngOnChanges() {
        this.getMaintainPie()
        this.getLineCharts()
        this.getLineCharts2()
        this.getDashChart()
        this.getTables()
        this.getTable()
        this.getPcTable()
        this.getHostTable()
    }

}

