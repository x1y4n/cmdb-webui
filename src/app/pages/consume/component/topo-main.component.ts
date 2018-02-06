import { Component, OnInit, Input, AfterViewInit, ComponentFactory, ComponentFactoryResolver, EventEmitter, Output, OnChanges, SimpleChanges, SimpleChange, ComponentRef, ViewChild, ViewContainerRef } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
declare var $: any;
declare var config: any;
@Component({
    
    selector: 'topo-main',
    templateUrl: './../view/topo-main.component.html',
    styleUrls: ['./style.css']
})
export class TopoMainComponent implements OnInit {
    @Input()
    topoGraphSelected: any;
    indicator: any;
    topoGraphs: any;
    @Input()
    currentPage: number;
    endPage: number;
    pageLength: number;
    type: string;
    //拓扑图列表搜索关键字
    keywords: string;
    level: number;
    deleted:boolean;
    //搜索模型实例分组关键字
    instanceKeyword:string;
    topoName: string;
    topoLable:string;
    topoDiscription: string;
    consumeGraphID: number;
    isSubmit:number;
    editType:string;
    moduleOrInstance:string;
    //控制拓扑图tab页
    selected :number;
    //页面高度自适应
    pageHeight: number;

    whichSel: number = 1;

    constructor(private activatedRoute: ActivatedRoute, private CmdbService: CmdbService) { }

    ngOnInit() {
        this.type = 'small';
        this.currentPage = 1;
        this.endPage = 10;
        this.pageLength = 5;
        this.moduleOrInstance = 'instance';
        let ngthis = this;
        this.selected = 1;
        this.level = 1;
        this.deleted = false;
        this.getConsumeGraphList();
        this.pageHeight = document.documentElement.clientHeight - 80

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 80
            });
    }

    //点击小拓扑图展示拓扑图明细
    showTopoDetail(obj:any){
        this.topoGraphSelected = obj;
        this.topoName = this.topoGraphSelected.consumeGraphName;
        this.type = 'view';
    }

    //根据关键字查询满足条件的拓扑图列表
    getConsumeGraphList(){
        this.topoGraphs = null;
        let ngthis = this;
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url: config.webServer+'consumeGraph/queryConsumeGraph.do',
            data: {"pageNum":ngthis.currentPage,"keyword":ngthis.keywords,"level":ngthis.level,"isDeleted":ngthis.deleted,"pageSize":7 },
            success: function (data:any) {
                if(data.data.code="000000"){
                    ngthis.endPage = ngthis.pageLength = data.data.pageCount
                    ngthis.topoGraphs = data.data.resultSet;
                    // ngthis.endPage = ngthis.topoGraphs.length;
                }
                ngthis.keywords = '';
            },
            dataType: 'json'
        });
    }

    //新增一条拓扑图信息
    addConsumeGraph(){
        let ngthis = this;
        //判断是否可提交
        if(!this.topoName&&this.topoDiscription){
            this.isSubmit = 1;
        }else if(this.topoName&&!this.topoDiscription){
            this.isSubmit = 2;
        }else if(!this.topoName&&!this.topoDiscription){
            this.isSubmit = 3; 
        }else{
            this.isSubmit = 0;
        }
        //可提交
        if(this.isSubmit == 0){
            document.getElementById("top_close").click();
            let url:string, data:any;
            //提交数据，保存成功后将生成的拓扑图信息返回（与编辑时获取的拓扑图信息相比只有拓扑JSON是空的）
            if(this.consumeGraphID){
                url = config.webServer+'consumeGraph/modifyConsumeGraph.do';
                data = {"consumeGraphID":this.consumeGraphID,"consumeGraphName":this.topoName,"description":this.topoDiscription,"topoLable":this.topoLable};
                this.consumeGraphID = null;
            }else{
                url = config.webServer+'consumeGraph/addConsumeGraph.do';
                data = {"consumeGraphName":this.topoName,"description":this.topoDiscription,"topoLable":this.topoLable};
            }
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
                        alert("保存成功！")                        
                    }else{
                        alert(data.message);
                    }
                },
                dataType: 'json'
            });
        }
    }

    //切换tab
    showOrNot(state: number) {
        this.selected = state;
        this.level = state;
        this.getConsumeGraphList();
    }

    //点击编辑按钮
    editTopology(){
        this.type = 'edit';
    }

    //保存编辑、新增拓扑图
    saveTopology(){
        // this.topoGraphSelected = null;
        // this.type = 'small';
        // //重新获取拓扑图列表
        // this.getConsumeGraphList();
    }

    //取消保存
    cancelSaveTopology(){
        this.type = 'small';
        this.currentPage = 1;
        this.topoGraphSelected = null;
        this.getConsumeGraphList();
    }

    //重置是否可提交标记
    resertAdding(editType:string,topoInfo:any){
        this.isSubmit = 0;
        this.topoName = null;
        this.topoDiscription = null;
        this.editType = editType;
        if(editType=='2'&&null!=topoInfo){
            this.topoName = topoInfo.consumeGraphName;
            // this.topoLable = topoInfo.Lable;
            this.topoDiscription = topoInfo.description;
            this.consumeGraphID = topoInfo.consumeGraphID;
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
        if(this.currentPage!=event){
            this.currentPage = event;
            console.log("currentPage="+this.currentPage);
            this.getConsumeGraphList();
        }
        
    }

    //删除拓扑图
    deleteConsumeGraph(consumeGraphID:number){
        let ngthis = this;
        $.ajax({
            type: 'POST',
            xhrFields:{withCredentials:true},
            url:config.webServer+'consumeGraph/deleteConsumeGraph.do',
            data:{"consumeGraphID":consumeGraphID},
            dataType:'json',
            success:function(data:any){
                if(data.code=='000000'){
                    ngthis.getConsumeGraphList();
                    alert('删除成功！');
                }
                else alert(data.message);
            }
        })
    }
    
    
    ngOnChanges(){
        
        
    }   

    //新增函数
    intoConumeList(id: number) {
        this.whichSel = 2;
        
    }

    // currentList: Array<any> = ["标签", "小标签", "中标签", "下标签", "BBC", ""]
       
}