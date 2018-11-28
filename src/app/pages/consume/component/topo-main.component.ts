import { Component, OnInit, Input, AfterViewInit, ComponentFactory, ComponentFactoryResolver, EventEmitter, Output, OnChanges, SimpleChanges, SimpleChange, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { setTimeout } from 'timers';
declare var $: any;
declare var config: any;
declare var toastr:any;
declare var swal: any;
@Component({
    
    selector: 'topo-main',
    templateUrl: './../view/topo-main.component.html',
    styleUrls: ['./style.css']
})
export class TopoMainComponent implements OnInit, AfterViewInit {
    @Input()
    topoGraphSelected: any;

    indicator: any;

    topoGraphs: any = null;

    @Input()
    currentPage: number;

    endPage: number;

    pageLength: number;
    
    type: string;
    //拓扑图列表搜索关键字
    keywords: string;
    level: number; //消费广场/小组/我的视图
    deleted:boolean;
    //搜索模型实例分组关键字
    instanceKeyword:string;

    topoName: string;
    // 传递标签
    labelStr: string;

    topoLable:string;

    topoDiscription: string;

    consumeGraphID: number;

    isSubmit:number;

    editType:string;
    //数据总数
    totalNumber: number;

    moduleOrInstance:string;
    //控制拓扑图tab页
    selected :number;
    // 视图类型
    selectedtopoType: number;
    //页面高度自适应
    pageHeight: number;

    whichSel: number = 1;

    delayShow: boolean;

    newLabelNameLast: string;

    tempcustomLabelList: Array<any> = []

    hadChoosedTag: Array<any> = [];

    subCustomLabelList: Array<any> = [];

    SelectTagList: boolean = false;

    selectedIndex: number;

    addTopolabel: string = ""; 

    currentLable: Array<any> = [];

    newLabelName: string;

    isAddLabel: boolean = true;

    customLabelList: Array<any> = []

    width: any = "41%";

    loadingList: number = 0;

    consumeGraphType: number = 0;

    //当前类型：消费广场1，小组2；我的视图3；默认选择消费广场
    // 选择的类型topo自定义报表
    currentType: number = 0;
    // 新建topo视图标志
    isNewTopoGraph: number = 0;

    opt: Array<any> = [
        {name: "拓扑", select: true, code: 0},
        {name: "自定义查询列表", select: false, code: 1},
        {name: "报表", select: false, code: 2}
    ]

    bgColor: Array<string> = ["#F78459", "#F7BD59", " #59F7C3", " #59E5F7", " #59A8F7", " #5978F7", " #9559F7", "#5959F7"]

    constructor(private activatedRoute: ActivatedRoute, private CmdbService: CmdbService) { }

    ngOnInit() {
        this.type = 'small';
        this.currentPage = 1;
        this.endPage = 10;
        this.pageLength = 5;
        this.moduleOrInstance = 'instance';
        let ngthis = this;
        this.selected = 1;
        this.selectedtopoType = 0;
        this.level = 1;
        this.deleted = false;
        this.delayShow = false;
        // this.getWidth(this.width)
        // this.getConsumeGraphList(); 
        this.getConsumeGraphListByType(this.selected,this.selectedtopoType);
        // this.getMaintainGroupList()
        // console.log("clientHeight",document.documentElement.clientHeight);
        this.pageHeight = document.documentElement.clientHeight - 80;
        console.log("oninit");
        
        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 80
            });
    }

    ngAfterViewInit() {
        console.log("afterviewinit");
        this.loadingFun();
        this.width = (this.pageHeight * 0.45 -20 ) * 0.446
        // this.getConsumeGraphListByType(this.selected,this.selectedtopoType);
    }    

    loadingFun() {
    }
    // 直接展示编辑页面
    // shownewTopo(obj:any){
    //     // console.log(obj);
    //     this.consumeGraphType = obj.consumeGraphType || 0
    //     this.consumeGraphID = obj.consumeGraphID
    //     var _this = this
    //     this.topoGraphSelected = obj;
    //     this.topoName = this.topoGraphSelected.consumeGraphName;
    //     this.type = 'edit';
    //     var url = config.webServer + "/consumeGraph/getConsumeGraphInfo.do?consumeGraphID=" + obj.consumeGraphID + "&consumeGraphType=" + this.consumeGraphType
    //     $.ajax({
    //         type: 'get',
    //         xhrFields:{withCredentials:true},
    //         url: url,
    //         success: function(info: any) {
    //             if(info['code'] === "000000") {
    //                 _this.topoGraphSelected = info.data.consumeGraph
    //             }
    //         },
    //         dataType: "json"
    //     })
    // }


    //点击小拓扑图展示拓扑图明细
    showTopoDetail(obj:any){
        // console.log(obj);
        this.consumeGraphType = obj.consumeGraphType || 0
        this.consumeGraphID = obj.consumeGraphID
        var _this = this
        this.topoGraphSelected = obj;
        this.topoName = this.topoGraphSelected.consumeGraphName;
        this.type = 'view';
        var url = config.webServer + "/consumeGraph/getConsumeGraphInfo.do?consumeGraphID=" + obj.consumeGraphID + "&consumeGraphType=" + this.consumeGraphType
        $.ajax({
            type: 'get',
            xhrFields:{withCredentials:true},
            url: url,
            success: function(info: any) {
                if(info['code'] === "000000") {
                    _this.topoGraphSelected = info.data.consumeGraph
                }
            },
            dataType: "json"
        })
    }

    //根据关键字查询满足条件的拓扑图列表
    getConsumeGraphList(){
        if(this.selected !== 2) {
            // this.topoGraphs = null;
            let ngthis = this;
            let pageNum =10000;
            // if(this.selected == 1) {
            //     pageNum = 8;
            // }else {
            //     pageNum = 7;
            // }
            this.loadingList = 0
            $.ajax({
                type: 'POST',
                xhrFields:{withCredentials:true},
                url: config.webServer+'consumeGraph/getConsumeGraphList.do',
                data: {"pageNum":ngthis.currentPage,"keyword":ngthis.keywords,"level":ngthis.level,"isDeleted":ngthis.deleted,"pageSize":pageNum },
                success: function (data:any) {
                        ngthis.delayShow = true;
                        ngthis.endPage = ngthis.pageLength = data.data.pageCount || 1
                        ngthis.totalNumber = data.data.resultCount;
                        ngthis.topoGraphs = data.data.resultSet;
                        if(ngthis.topoGraphs.length == 0) {
                            toastr["warning"]("搜索结果不存在","消费管理-我的视图");
                        }
                },
                complete: function() {
                   ngthis.loadingList = 1;
                    if($(".topo-pic-box").length > 0) {
                        this.width = $(".topo-pic-box").height();
                    }
                },
                dataType: 'json'
            });
        }else {
            if(this.whichSel == 2) {
                let id = +localStorage.getItem("groupID");
               
                this.getGroupConsumeList(id);
            }else {
                this.getMaintainGroupList();
            }
            
        }
        console.log(this.topoGraphs);
    }

    //根据类型显示列表
    getConsumeGraphListByType(level: number,type: number){
        if(this.selected !== 2) {
            // this.topoGraphs = null;
            let ngthis = this;
            let pageNum = 10000;
            
            this.loadingList = 0
            $.ajax({
                type: 'POST',
                async:false,
                xhrFields:{withCredentials:true},
                url: config.webServer+'consumeGraph/getConsumeGraphList.do',
                data: {"pageNum":ngthis.currentPage,"consumeGraphType": type,"level":level,"isDeleted":ngthis.deleted,"pageSize":pageNum },
                success: function (data:any) {
                        console.log("ajax",level,type);
                        ngthis.delayShow = true;
                        ngthis.endPage = ngthis.pageLength = data.data.pageCount || 1
                        ngthis.totalNumber = data.data.resultCount;
                        ngthis.topoGraphs = data.data.resultSet;
                        if(ngthis.topoGraphs.length == 0) {
                            toastr["warning"]("搜索结果不存在","消费管理-我的视图");
                        }
                },
                complete: function() {
                   ngthis.loadingList = 1;
                    if($(".topo-pic-box").length > 0) {
                        this.width = $(".topo-pic-box").height();
                    }
                },
                dataType: 'json'
            });
        }else {
            if(this.whichSel == 2) {
                let id = +localStorage.getItem("groupID");
               
                this.getGroupConsumeList(id);
            }else {
                this.getMaintainGroupList();
            }
            
        }
        console.log(this.topoGraphs);
    }

    createNewgraph(consumeGraphType: number) {
        console.log("crete");
        let self = this;
        self.consumeGraphType = consumeGraphType || 0
        // this.consumeGraphID = obj.consumeGraphID
        // var _this = this
        if(consumeGraphType == 0){
            self.topoGraphSelected = {"consumeGraphID":-1,"consumeGraphLink":"","consumeGraphName":"","consumeGraphType":0,"createTime":null,"createUser":"admin","deleted":false,"description":"","groupID":"","instanceObjectJson":"","issued":false,"label":"","modifyTime":null,"modifyUser":"","thumbnailPath":"","topologyJson":""};
        }
        else if(consumeGraphType == 1) {
            let url = config.webServer+'consumeGraph/addConsumeGraph.do';
            let data = { "consumeGraphType": consumeGraphType};  
            $.ajax({
                // async: false,
                type: 'POST',
                xhrFields:{withCredentials:true},
                url: url,
                data: data,
                success: function (data:any) {
                    console.log(data);
                    if(data.code=='000000'){
                        if(this.consumeGraphID){
                            // self.type = 'new';
                            self.topoGraphSelected = data.data;
                        }
                        // console.log("创建新视图");
                        //传回id,展开视图
                        console.log(data.data);
                        // console.log(self.topoGraphSelected);
                        self.showTopoDetail(data.data);
                        //  self.type = 'edit';
                        // self.shownewTopo(data.data);
                        //self.shownewTopo();
                        
                                            
                    }else{
                        console.log("创建失败");
                        console.log(data.message);
                    }
                },
                dataType: 'json'
            });
            // this.showTopoDetail(this.topoGraphSelected);
        }
        // this.topoName = this.topoGraphSelected.consumeGraphName;
        this.type = 'edit';

    }

    // 新增拓扑图信息,先获取id，后展开初始页面，
    // openNewgraph(consumeGraphType: number) {
    //     let self = this;
    //     let url:string, data: any;
    //     url = config.webServer+'consumeGraph/addConsumeGraph.do';
    //     data = { "consumeGraphType": consumeGraphType};
    //     $.ajax({
    //         // async: false,
    //         type: 'POST',
    //         xhrFields:{withCredentials:true},
    //         url: url,
    //         data: data,
    //         success: function (data:any) {
    //             console.log(data);
    //             if(data.code=='000000'){
    //                 if(this.consumeGraphID){
    //                     // self.type = 'new';
    //                     self.topoGraphSelected = data.data;
    //                 }
    //                 // console.log("创建新视图");
    //                 //传回id,展开视图
    //                 console.log(data.data);
    //                 // console.log(self.topoGraphSelected);
    //                 //self.showTopoDetail(data.data);
    //                 //  self.type = 'edit';
    //                 self.shownewTopo(data.data);
    //                 //self.shownewTopo();
                    
                                       
    //             }else{
    //                 console.log("创建失败");
    //                 console.log(data.message);
    //             }
    //         },
    //         dataType: 'json'
    //     });
    //     // this.showTopoDetail(this.topoGraphSelected);
    // }

    // 修改topoGraph message
    // saveNewTopology() {
    //     this.topoDiscription = this.topoDiscription || "";
    //     if(!this.topoName || this.topoName.trim() == "") {
    //         this.isSubmit = 1;
    //     }
    //     else {
    //         this.isSubmit = 0;
    //     }
    //     let consumeGraphType = this.consumeGraphType;
    //     if(this.isSubmit == 0) {
    //         document.getElementById("top_close").click();
    //         let url:string, data:any;
    //         let labelString: string = "";
    //         for(let i = 0; i < this.currentLable.length; i++) {
    //             if(i == 0) {
    //                 labelString += this.currentLable[0].labelName;
    //             }else {
    //                 labelString += "," + this.currentLable[i].labelName
    //             }
               
    //         }
    //         url = config.webServer+'consumeGraph/modifyConsumeGraph.do';
    //         data = {"consumeGraphID":this.consumeGraphID,"consumeGraphName":this.topoName,"description":this.topoDiscription,"label":labelString};
    //         console.log(this.consumeGraphID);
    //         this.consumeGraphID = null;
    //         $.ajax({
    //             type: 'POST',
    //             xhrFields:{withCredentials:true},
    //             url: url,
    //             data: data,
    //             success: function (data:any) {
    //                 if(data.code=='000000'){
    //                     if(this.consumeGraphID){
    //                         this.type = 'new';
    //                         this.topoGraphSelected = data.data;
    //                     }
    //                     // this.getConsumeGraphList();
    //                     // alert("保存成功！")  
    //                     console.log("bbab");  
    //                     swal("保存成功", "请继续操作！", "success")                    
    //                 }else{
    //                     swal("保存失败", data.message, "error")
    //                 }
    //                 this.currentLable = []
    //             },
    //             dataType: 'json'
    //         });
    //     }
    // }

    //新增一条拓扑图信息
    addConsumeGraph(){
        console.log("addConsumeGraph");
        let ngthis = this;
        //判断是否可提交
        this.topoDiscription = this.topoDiscription || ""
        if(!this.topoName || this.topoName.trim() == ""){
            this.isSubmit = 1;
         
        }else{
            this.isSubmit = 0;
        }
        let consumeGraphType = this.opt.filter(val => {
            return val.select == true
        })
        //可提交
        if(this.isSubmit == 0){
            document.getElementById("top_close").click();
            let url:string, data:any;
            let labelString: string = "";
            for(let i = 0; i < this.currentLable.length; i++) {
                if(i == 0) {
                    labelString += this.currentLable[0].labelName;
                }else {
                    labelString += "," + this.currentLable[i].labelName
                }
               
            }
            this.labelStr = labelString;
            console.log("labStr",this.labelStr);
            //提交数据，保存成功后将生成的拓扑图信息返回（与编辑时获取的拓扑图信息相比只有拓扑JSON是空的）
            //修改消费
            if(this.consumeGraphID && this.consumeGraphID!=null&& this.consumeGraphID!=-1){
                url = config.webServer+'consumeGraph/modifyConsumeGraph.do';
                data = {"consumeGraphID":this.consumeGraphID,"consumeGraphName":this.topoName,"description":this.topoDiscription,"label":labelString};
                console.log(data);
                // this.consumeGraphID = null;

                $.ajax({
                    type: 'POST',
                    xhrFields:{withCredentials:true},
                    url: url,
                    data: data,
                    success: function (data:any) {
                        if(data.code=='000000'){
                            if(this.consumeGraphID){
                                ngthis.type = 'new';
                                ngthis.topoGraphSelected = data.data;
                            }
                            ngthis.getConsumeGraphList();
                            //ngthis.getConsumeGraphListByType(3,ngthis.selectedtopoType);
                            // alert("保存成功！")    
                            console.log("bab");
                            swal("保存成功", "请继续操作！", "success")                    
                        }else{
                            console.log(data.message);
                            swal("保存失败", data.message, "error")
                        }
                        ngthis.currentLable = []
                    },
                    dataType: 'json'
                });
            }
            //新增消费
            else{ 
                // url = config.webServer+'consumeGraph/addConsumeGraph.do';
                // data = {"consumeGraphName":this.topoName, "consumeGraphType":consumeGraphType[0].code, "description":this.topoDiscription,"label": labelString};
            } 
        }
    }

    //切换tab
    // showOrNot(state: number) {
    //     this.delayShow = false;
    //     this.currentPage = 1;
    //     this.selected = state;
    //     this.level = state;
    //     if(state !== 2) {
    //         this.whichSel = 1;
    //     }
    //     this.loadingFun();
    //     this.getConsumeGraphList();
    // }

    showOrNot(state:number) {
        this.delayShow = false;
        this.currentPage = 1;
        this.selected = state;
        this.level = state;
        this.currentType = state;
        // this.selectedtopoType = 10;
        if(state !== 2) {
            this.whichSel = 1;
        }
        this.loadingFun();
        // this.getConsumeGraphList();
        this.getConsumeGraphListByType(this.selected,this.selectedtopoType);
    }

    //   根据选择场景切换tab
    showType(type: number) {
       this.delayShow = false;
       this.loadingFun();
       //this.getConsumeGraphList(type);
      //  let currentType = this.currentType || 1;
       this.consumeGraphType = type;
       this.selectedtopoType = type;
       console.log(this.selected);
       console.log(this.selectedtopoType);
       this.getConsumeGraphListByType(this.selected, this.selectedtopoType);
       switch(this.selected){
            case 1:
                console.log("消费广场下");
                break;
            case 2:
                console.log("小组下");
                break;
            case 3:
                console.log("我的视图");
                break;
            default:
                console.log("未选择类型");
       }
   }

    //点击编辑按钮
    editTopology(){
        this.type = 'edit';
    }

    //保存编辑、新增拓扑图
    saveTopology(){
        // swal({
        //     title: '确定要吗？',
        //     type: "warning",
        //     showCancelButton: true,
        //     confirmButtonClass: "btn-info",
        //     confirmButtonText: "确定",
        //     cancelButtonText: "取消",
        //     closeOnConfirm: false,
        //     closeOnCancel: true
        // },function(isConfirm: any) {
        //     if(isConfirm) {
        //         this.topoGraphSelected = null;
        //         this.type = 'small';
        //         //重新获取拓扑图列表
        //         this.getConsumeGraphList();
        //         swal("保存成功", "请继续操作！", "success")
        //     }
        // })
        
        // if(this.topoName =='' || this.topoName.trim() == ''){
        //     this.resertAdding('1', null );
        //     console.log("新加的")
        //     $('#addTopoModal').modal('show');
        // }
        // else {
        //     console.log("不弹出了");
        // }
    }

    //取消保存
    cancelSaveTopology(e?: any){
        console.log(this.consumeGraphID);
        console.log(this.topoName);
        var regex = /^[a-z0-9A-Z_\u4e00-\u9fa5]+$/;
        var isright= regex.test(this.topoName);
        console.log(isright);
        if(isright == false){
            $.ajax({
                type: 'POST',
                xhrFields:{withCredentials:true},
                // url:config.webServer+'consumeGraph/deleteConsumeGraph.do',
                url:config.webServer+'consumeGraph/IsDeleteGraph.do?IsDeleted=true',
                data:{"consumeGraphID":this.consumeGraphID},
                dataType:'json',
                success:function(data:any){
                    if(data.code=='000000'){
                       // ngthis.getConsumeGraphList();
                        //swal("删除成功", "请继续操作！", "success")
                    }
                    //else swal("删除失败", "请继续操作！", "error");
                }
            })
        }
        this.type = 'small';
        this.currentPage = 1;
        this.topoGraphSelected = null;
        if(this.selected == 2) {
            this.intoConumeList(this.thisGroupID, 1)
        }else {
            this.currentLable = [];
            console.log("cancelSaveTopo");
            this.topoName = '';
            this.topoDiscription = '';
            this.topoGraphSelected = null;
            this.topoLable = ''
            // this.getConsumeGraphList();
            this.getConsumeGraphListByType(this.selected,this.selectedtopoType);
        }
        
    }

    getWidth(event: any) {
        this.width = event;
    }
    //重置是否可提交标记
    resertAdding(editType:string,topoInfo:any){
        console.log("reset");
        this.newLabelName = "";
        this.isSubmit = 0;
        this.topoName = null;
        this.topoDiscription = "";
        this.editType = editType;
        this.currentLable = [];
        this.selectedIndex = 0;
        this.subCustomLabelList = []
        if(editType=='2'&&null!=topoInfo){
            this.topoName = topoInfo.consumeGraphName;
            // this.topoLable = topoInfo.Lable;
            this.topoDiscription = topoInfo.description;
            this.consumeGraphID = topoInfo.consumeGraphID;
            if(topoInfo.label !== "") {
                for(let i = 0; i < topoInfo.label.split(",").length; i++) {
                    let obj = {}
                    obj["labelName"] = topoInfo.label.split(",")[i]
                    this.currentLable.push(obj)
                }
            }
            
        }
        if(this.selected == 3) {
            this.getCoustomLableList()
        }
    }

    //鼠标放置在标题上显示编辑和删除拓扑图按钮
    showDeleteTopoDiv(event:any){
        if(this.selected == 3) {
            if(event.type=="mouseover"){
                $(event.target).find(".topoLableDiv").css("display","none");
                $(event.target).find(".deleteTopoDiv").show();
            }else{
                $(event.target).find(".deleteTopoDiv").css("display","none");
                $(event.target).find(".topoLableDiv").show();
            }
        }
        
    }

    pageChange(event:any){
        console.log("pageChange");
        if(this.currentPage!=event){
            this.currentPage = event;
            //this.getConsumeGraphList();
            this.getConsumeGraphListByType(this.selected,this.selectedtopoType);
        }
        
    }

    //删除拓扑图
    deleteConsumeGraph(consumeGraphID:number){
        let ngthis = this;
        swal({
            title: '确定要删除吗？',
            type: "warning",
            showCancelButton: true,
            confirmButtonClass: "btn-info",
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            closeOnConfirm: false,
            closeOnCancel: true
        },
            function (isConfirm: any) {
               if(isConfirm) { 
                   
                    $.ajax({
                        type: 'POST',
                        xhrFields:{withCredentials:true},
                        // url:config.webServer+'consumeGraph/deleteConsumeGraph.do',
                        url:config.webServer+'consumeGraph/IsDeleteGraph.do?IsDeleted=true',
                        data:{"consumeGraphID":consumeGraphID},
                        dataType:'json',
                        success:function(data:any){
                            if(data.code=='000000'){
                                // ngthis.getConsumeGraphList();
                                ngthis.getConsumeGraphListByType(ngthis.selected,ngthis.selectedtopoType)
                                swal("删除成功", "请继续操作！", "success")
                            }
                            else swal("删除失败", "请继续操作！", "error");
                        }
                    })
                }
            }
        )
    }
    
    
    ngOnChanges(){

    }   


    //小组新增的代码
    maintainGroupList: Array<any> = [];
    getMaintainGroupList() {

        let ngthis = this;
        this.loadingList = 0
        $.ajax({
            url: config.webServer + "maintainGroup/getMaintainGroupList.do",
            xhrFields:{withCredentials:true},
            type: "post",
            data: {"pageNum":ngthis.currentPage,"keyword":ngthis.keywords,"pageSize":8, "inThisGroup": true},
            success: function(data: any) {
                ngthis.endPage = ngthis.pageLength = data.data.pageCount;
                ngthis.totalNumber = data.data.resultCount;
                ngthis.maintainGroupList = data.data;
            },
            complete: function() {
                ngthis.loadingList = 1;
            },
            dataType: 'json'
        })
    }

    


    thisGroupID: number;
    intoConumeList(id: number, count: number) {
        
        if( count !== 0 ) {
            this.loadingList = 0;
            this.whichSel = 2;
            this.thisGroupID = id;
            localStorage.setItem("groupID", id + '')
            localStorage.setItem("pageCur", this.currentPage + '')
            this.currentPage = 1;
            this.getGroupConsumeList(this.thisGroupID)
        }else {
            if(!document.getElementById("toast-container")) {
                toastr["warning"]("当前维护组无列表", "消费组管理")
            }
        }
        
    }
    //新增函数
    correctness: boolean;
    getGroupConsumeList(id:number) {
        let ngthis = this;
        this.loadingList = 0
        // id = +localStorage.getItem("groupID")
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url: config.webServer+'consumeGraph/getConsumeGraphList.do',
            data: {"pageNum":ngthis.currentPage,"keyword":ngthis.keywords,"level":2,"isDeleted":ngthis.deleted,"pageSize":8,"groupID":id },
            success: function (data:any) {
                if(data.data.code="000000"){
                    // this.delayShow = true;
                    if(data.data.pageCount == 0) {
                        ngthis.endPage = ngthis.pageLength = 1;
                    }else {
                        ngthis.endPage = ngthis.pageLength = data.data.pageCount
                    }
                
                    ngthis.topoGraphs = data.data.resultSet;

                    
                    ngthis.totalNumber = data.data.resultCount;
                    if(ngthis.topoGraphs.length == 0) {
                        ngthis.correctness = true;
                    }else{
                        ngthis.correctness = false;
                    }
                    ngthis.loadingList = 1
                }
                ngthis.keywords = '';
            },
            dataType: 'json'
        });
    }

    flag: boolean = true;

    subCustomLabelDisplay() {  
        this.flag = false;
        document.getElementById("newLabelInput").focus(); 
        if(this.subCustomLabelList.length>0){
            this.subCustomLabelList = [];
        }else{
            this.getLabelListByInput(null);
        }
        
    }

    disSelectLabel(index: number) {
        this.currentLable.splice(index,1);
        this.getCoustomLableList();
        this.clearList();
        
    }

    getCoustomLableList() {
        let url =  'authorityLabel/getLabelByLabelGroupID.do'
        let param = 'labelKind=消费组标签';
        this.CmdbService.postDataByFullUrl(url,param).subscribe(data => {
            if (data['code'] == '000000') {
                this.customLabelList = data['data']
                this.tempcustomLabelList = [...this.customLabelList]
            }else {
                toastr["error"](data['message'], "维护组管理")
            }
        })
    }

    getLabelListByInput(event: any) {
        if(document.getElementById("subCustomLabelListDiv") && event && event.code){
            if(event.code == 'ArrowUp' && this.selectedIndex > 0){
                this.selectedIndex -= 1;
                document.getElementById("subCustomLabelListDiv").scrollTop -= 25;
            }else if(event.code == 'ArrowDown' && this.selectedIndex < this.subCustomLabelList.length - 1){
                this.selectedIndex += 1;
                document.getElementById("subCustomLabelListDiv").scrollTop += 25;
            }else if(event.code != 'Enter'){
                this.selectedIndex = 0;
                document.getElementById("subCustomLabelListDiv").scrollTop = 0;
            }   
        }
        this.subCustomLabelList = [];
        this.customLabelList = [...this.tempcustomLabelList];
        if(this.newLabelName){
            if(this.newLabelName.indexOf(",") >= 0){
                this.newLabelName = "";
                toastr["warning"]("实例标签名禁止使用逗号", "维护组管理");
                return;
            }
            for(let i in this.customLabelList){ 
                if(this.customLabelList[i].labelName.indexOf(this.newLabelName)>=0){
                    for(let j in this.currentLable){
                        if(this.currentLable[j].labelName == this.customLabelList[i].labelName){
                            this.customLabelList.splice(Number(i),1,"");
                        }
                    }
                }else{
                    this.customLabelList.splice(Number(i),1,"");
                }
            }
        }else{
            for(let i in this.customLabelList){
                for(let j in this.currentLable){
                    if(this.currentLable[j].labelName == this.customLabelList[i].labelName){
                        this.customLabelList.splice(Number(i),1,"");
                    }
                }
            }
        }
        for(let i in this.customLabelList){
            if(this.customLabelList[i]){
                this.subCustomLabelList.push(this.customLabelList[i].labelName);
            }
        }
    }

    resertLastValue() {
        this.newLabelNameLast = this.newLabelName;
    }

    removeLastLabel() {
        if(!this.newLabelName && !this.newLabelNameLast && this.currentLable.length > 0){
            if(this.currentLable[this.currentLable.length-1].labelKind == '系统标签' || this.currentLable[this.currentLable.length-1].labelKind == '应用标签' ){
                toastr["warning"]("系统标签和应用标签无法删除！","维护组管理");
            }else{
                this.currentLable.splice(this.currentLable.length-1,1);
            }
        }
        this.getLabelListByInput(null);
        
    }

    addCoustomLable() {
        this.isAddLabel = true;
        for(let i in this.subCustomLabelList){
            if(this.newLabelName == this.subCustomLabelList[i]){
                this.selectedIndex = Number(i);
                this.isAddLabel = false;
            }
            if(!this.newLabelName){
                this.isAddLabel = false;
            }
        }
        if(!this.isAddLabel){
            this.currentLable.push({"labelName":this.subCustomLabelList[this.selectedIndex],"labelID":"","labelKind":"消费组标签"});
            this.newLabelName = "";
            this.getLabelListByInput(null);
        }else if(this.newLabelName){
            let url = 'authorityLabel/addLabel.do?'
            let newLableInfo  = {"description": "",
                    "labelKind": "消费组标签",
                    "labelName": this.newLabelName,
                    "rule": ""}
            let param = 'labelInfo=' + JSON.stringify(newLableInfo)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data.code == '000000') {
                    this.subCustomLabelList.push(this.newLabelName);
                    this.currentLable.push({"labelName":this.newLabelName,"labelID":"","labelKind":"消费组标签"});
                    this.tempcustomLabelList.push({"labelName":this.newLabelName,"labelID":"","labelKind":"消费组标签"});
                    this.newLabelName = "";
                    this.getLabelListByInput(null);
                } else {
                    toastr["error"](data.message, '提示：');
                }
            })
        } 
        
    }

    chooseLabelFromList(label: string) {
        for(let i in this.customLabelList){
            if(this.customLabelList[i].labelName == label){
                this.currentLable.push(this.customLabelList[i])
            }
        }
        this.subCustomLabelDisplay();
        
    }

    resertSelectedIndex(index: number) {
        this.selectedIndex = index;
    }
    clearList() {
        this.subCustomLabelList = [];
    }

    goback() {
        this.whichSel = 1;
        this.currentPage = +localStorage.getItem("pageCur");
        console.log(this.selected,this.selectedtopoType);
        // this.CmdbService.moduleNodeInfo.unsubscribe()
        // this.getMaintainGroupList()
    }

    listFade() {
    //     this.subCustomLabelList = []
    }

    removeDownLst() {
        if(this.subCustomLabelList.length > 0 && this.flag) {
            this.subCustomLabelList = [];
        }
        this.flag = true;
    }

    //新增功能：添加列表
    optionChange(op: any) {
        for(let ele of this.opt) {
            if(ele.name !== op.name) {
                ele.select = false
            }
        }
        console.log(op)
    }
  
}