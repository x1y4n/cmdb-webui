import { reModuleName } from './../rename.pipe';
import { Component, OnInit, OnChanges, Output, Input, EventEmitter, AfterViewInit, OnDestroy, SimpleChanges, ElementRef, ViewChild, ViewRef, ViewChildren, QueryList } from '@angular/core'
// import "layui"
import * as XLSX from 'xlsx';

import { Serializer } from '@angular/compiler';
import { forEach } from '@angular/router/src/utils/collection';
import { jsonParse } from '../../maintain/cmdb-JSONparse.pipe';
import { timeInterval } from 'rxjs/operator/timeInterval';

declare var $: any;
declare var config: any;
declare var toastr: any;
declare var swal: any;
declare var laydate: any;

@Component({
    selector: "report-tableView",
    templateUrl: "../view/reportTableView.component.html",
    styleUrls: ['./style.css',
        `.float_header {
        position: relative;
        top: expression(eval(this.parentElement.parentElement.parentElement.scrollTop-2));
        background-color: #5D7B9D;
        color: White;
        font-weight: bold;
        height: 20px;
        z-index: 2;
        }
        .table tbody tr td{
            font-size: 12px;
            padding:5px
        }
        .table thead tr th{
            font-size: 12px;
            padding:5px
        }
    `],


})

export class reportTableView implements OnInit, OnChanges {
   fixedColumnIndex:Array<number> = [];
   fixedColumnCount: number = 4;
   sortShow:string = ''
   curRowID: number;
   InstanceAttribute: Array<any> = []
   relationshipModuleName:Array<any> =[]
   detailRelationListArray:Array<any> =[]
   detailRelationListArrayShow:Array<any>=[]
   @Input()type:string=""
   queryType:string=""
   equipStatus:string=""
   queryTime:string=''
   loadingList:string=""
   pageHeight:number=0
   totalPage:number=0
   totalNumber:number=0
   selectPage:number=1
   pageSize:number=20
   @Output()
    back = new EventEmitter<string>();


    constructor() {

    }
    // ngOnChanges(changes: SimpleChanges){
    //    console.log(this.queryType)
    // }

    ngOnInit() {
        this.relationshipModuleName= []
        this.InstanceAttribute = []
        this.detailRelationListArray = []
        this.loadingList ="loadingSuccess"
        this.pageHeight = document.documentElement.clientHeight - 80;
        this.detailRelationListArrayShow=[]
       
       
    }
    ngAfterViewInit(){
          console.log($("#test2"))
       if(this.type =='Device_in_and_out'){
        laydate.render({
            elem: '#test2'
            ,range: '~',
            theme: '#3A88FF',
            value:''
          }); 
       }
    }
    getRequest(){
                let self =this
                self.detailRelationListArray =[]
                self.InstanceAttribute=[]
                self.relationshipModuleName=[]
                self.fixedColumnIndex =[]
                let subData ={
                    queryType:'',
                    startTime:'',
                    endTime:''

                }
                if(this.type =="Device_in_and_out"){
                    let time = $("#test2").val().split('~')
                    subData.startTime =time[0]
                    subData.endTime =time[1]
                }else  if(this.queryType=="ma" || this.queryType=="zc"){
                    // subData.startTime =this.queryTime
                    subData.startTime=$("#test2").val() 
                    subData.endTime=$("#test3").val()
                    if(!!subData.startTime && !!subData.endTime){
                            let time1  =new Date(subData.startTime).getTime(),
                            time2  =new Date(subData.endTime).getTime()
                                if(time1-time2>0){
                                    toastr["warning"]("开始日期不得大于结束日期");
                                    return false
                                }
                    }

                }

            if(this.type=="Check_query" || this.type=="Equipment_expires"){
                        //核对查询和设备到期查询
                        subData.queryType =this.queryType
            }else if(this.type=="Equipment_health_status"){
                        subData.queryType ="jk"
                    
            }else if(this.type=="Device_in_and_out"){
                        subData.queryType ="" 
                    }
                    //进行非空过滤
                    // let subData2={}
                    for(let key in subData){
                        if(subData.hasOwnProperty(key) ){
                            if(!subData[key]){
                            delete subData[key] 
                        }
                    }
                    }
                this.loadingList ="loading"
                //如果不为出入库视图
                if(this.type!=='Device_in_and_out'){
                    this.getNoreportsView(subData)
                }else{
                    //进入报表视图查询
                    this.getreportTableView(subData)
                }
       
    }

    //获取出入库视图
        getreportTableView(subData:object){
            let self =this
            $.ajax({
                type: 'POST',
                xhrFields:{withCredentials:true},
                url: config.webServer+'consumeGraph/entryExitStatistics.do',
                data: subData,
                success: function (data:any) {
                    if(data.code=="000000"){
                        //如果返回的结果集不为空则执行以下操作
                            if(!!data.data){
                                //InstanceAttribute为table的表头
                                self.InstanceAttribute .push({attributesName:"设备类型"})
                                //先获取到结果的keys的集合
                                let firstHeader = Object.keys(data.data)
                                //对得到的对象第一个子对象进行表头的合并
                                Object.keys(data.data[firstHeader[0]]).map(item=>{
                                    self.InstanceAttribute .push({attributesName:item})
                                 })
                                 //对tbody的元素进行合并
                                 firstHeader.map(item=>{
                                    let newItem ={
                                        "设备类型":""
                                    }
                                    newItem["设备类型"]=item
                                    
                                    Object.assign(newItem,data.data[item])
                                    self.detailRelationListArray.push(newItem)
                                   
                                }) 
                            self.detailRelationListArrayShow = self.detailRelationListArray.slice(0,10)     
                            self.totalNumber =self.detailRelationListArray.length 
                            self.totalPage = Math.ceil(self.totalNumber/self.pageSize)
                            self.loadingList="loadingSuccess"
                            }else{
                                toastr["warning"]("搜索结果为空");
                            }
                   
                    }else{
                        self.loadingList="loadingSuccess"
                        self.totalNumber=0
                        self.totalPage =0
                        toastr["warning"](data.message);
                    }
                    
                },
                dataType: 'json'
            });
        }
    //获取非出入库报表视图
    getNoreportsView(subData:object){
        let self =this
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url: config.webServer+'consumeGraph/reportQuery.do',
            data: subData,
            success: function (data:any) {
               
                if(data.code=="000000"){
                    // this.delayShow = true;
                    if(!!data.data.resultSet&& data.data.resultSet.length >0){
                        Object.keys(data.data.resultSet[0]).map((item,index)=>{
                            if(index>2){
                                self.InstanceAttribute .push({attributesName:item})
                            }else{
                                self.relationshipModuleName.push({ralaModuleName:item})
                               
                            }
                        })
                        self.detailRelationListArray = data.data.resultSet
                        self.detailRelationListArrayShow = self.detailRelationListArray.slice(0,self.pageSize)
                        self.totalNumber =self.detailRelationListArray.length 
                        self.totalPage = Math.ceil(self.totalNumber/self.pageSize)
                        
                    }else{
                        toastr["warning"]("搜索结果不存在");
                    }
                    self.loadingList="loadingSuccess"
               
                }else{
                    self.loadingList="loadingSuccess"
                    self.totalNumber=0
                    self.totalPage =0
                    toastr["warning"](data.message);
                }
                
            },
            dataType: 'json'
        });
    }

    enter(n: string) {
       
    }


    dragoverRow(ind: number) {
        event.preventDefault()
    }
      //拖动
      
      dragRela(ind: number) {  //起
          this.curRowID = ind
      }
      dropRela(ind: number) {  //落
          console.log('drop' + ind)
          //落下时先移除原本行
          let curRow = this.InstanceAttribute.splice(this.curRowID, 1)
          // //再把原本行插入新的位置
          this.InstanceAttribute.splice(ind, 0, curRow[0])
      }

    // fixedColumn(index: number) {
    //     let ind = this.fixedColumnIndex.indexOf(index)
    //     if (ind > -1) {
    //         this.fixedColumnIndex.splice(ind, 1)
    //     } else {
    //         if (this.fixedColumnIndex.length < this.fixedColumnCount) {
    //             this.fixedColumnIndex.push(index)
    //         } else {
    //             this.fixedColumnIndex.splice(this.fixedColumnCount - 1, 1, index)
    //         }
    //     }
    // }

    fixedColumn(indexStr:any) {
        let ind = this.fixedColumnIndex.indexOf(indexStr)
        if (ind > -1) {
            this.fixedColumnIndex.splice(ind, 1)
            

        } else {
            if (this.fixedColumnIndex.length < this.fixedColumnCount) {
                this.fixedColumnIndex.push(indexStr)
            } else {
                this.fixedColumnIndex.splice(this.fixedColumnCount - 1, 1, indexStr)
            }
        }
        console.log(this.fixedColumnIndex)
    }
    sortCol: boolean = false
    sort(name: string, f?: number) {
        // this.sortCol = !this.sortCol
        // if (!f) {
        //     this.detailRelationListArray.sort((a, b): any => {
        //         if (this.sortCol) {
        //             return a[name].localeCompare(b[name])
        //         } else {
        //             return b[name].localeCompare(a[name])
        //         }

        //     })
        // } else {
        //     this.detailRelationListArray.sort((a, b): any => {
        //         if (this.sortCol) {
        //             return a[name]['InstanceName'].localeCompare(b[name]['InstanceName'])
        //         } else {
        //             return b[name]['InstanceName'].localeCompare(a[name]['InstanceName'])
        //         }

        //     })
        // }
    }

    add: boolean = false  //treu为展开， false为折叠
    section: any = {}
    folder(str: string, i: number) {
        if (str == 'all') {
            let flag = true;
            this.add = !this.add
            flag = this.add
            this.detailRelationListArray.forEach((val, ind) => {
                this.section[ind] = flag
            })
        } else {
            this.section[i] = !this.section[i]
            let tag = true
            for(var key in this.section) {
                tag = false
                if(this.section[key]) {
                    tag = true
                }
            }
            if(tag) {
                this.add = true
            }
        }

    }
    //selcet change函数
    getCheckquery(){
       if(this.queryType =="ma" || this.queryType=="zc"){
            setTimeout(()=>{
                console.log($("#test2"))
                laydate.render({
                    elem: '#test2',
                    theme: '#3A88FF',
                    value:'',
                  });
                  laydate.render({
                    elem: '#test3',
                    theme: '#3A88FF',
                    value:'',
                    
                  }); 
            },100) 
       }
    }
    //导出excle
    exportToexcle(){
        swal({
            title: "确认导出",
            text: "选择是否导出文件",
            type: "warning",
            showCancelButton: true,
            confirmButtonColor: "#DD6B55",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: true,
            closeOnCancel: true
        }, (isConfirm: any) => {
            if (isConfirm) {
                let excelTable : Array<any> = [];

                for(let i of this.detailRelationListArray){
                    let excelRow: object={};
                    //module name message
                    for(let k of this.relationshipModuleName){
                         excelRow[k.ralaModuleName] = i[k.ralaModuleName];
                    }
                    //instance message
                    for(let j of this.InstanceAttribute){
                        excelRow[j.attributesName] = i[j.attributesName];  
                    }
                    excelTable.push(excelRow);
                }
                //console.log('array',this.detailRelationListArray);
                this.jsonToSheet(excelTable, 'excel.xls');
                excelTable=[];  
            }   
        });
    }
      //json转excel方法
      jsonToSheet(json: any[], filename: string): void {
        //gengerate worksheet
        const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
        //generate workbook and worhsheet
        const workbook: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
        //save file
        XLSX.writeFile(workbook, filename);
    }

    pageChange(val:number){
        this.selectPage = val
        if(val == 1){
            this.detailRelationListArrayShow = this.detailRelationListArray.slice(0,this.pageSize)
           
        }else{
            let prev =(this.pageSize)*(val-1),
            next =((this.pageSize)*val)
            this.detailRelationListArrayShow =[]
            this.detailRelationListArrayShow = this.detailRelationListArray.slice(prev,next)
        }
    }
    goBack() {
        this.back.emit("");
    }

   
    
}
