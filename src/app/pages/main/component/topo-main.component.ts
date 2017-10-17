import { Component, OnInit, AfterViewInit, Input, OnChanges } from '@angular/core';
import { ActivatedRoute, Params } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
declare var $: any;
@Component({
    
    selector: 'topo-main',
    templateUrl: './../view/topo-main.component.html'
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
    //搜索模型实例分组关键字
    instanceKeyword:string;
    topoName: string;
    topoDiscription: string;
    isSubmit:number;

    constructor(private activatedRoute: ActivatedRoute, private CmdbService: CmdbService) { }

    ngOnInit() {
        this.type = 'small';
        this.currentPage = 1;
        this.endPage = 10;
        this.pageLength = 5;
        let ngthis = this;
        this.getConsumeGraphList();
    }

    //点击小拓扑图展示拓扑图明细
    showTopoDetail(obj:any){
        this.topoGraphSelected = obj;
        this.topoName = this.topoGraphSelected.consumeGraphName;
        this.type = 'view';
    }

    //根据关键字查询满足条件的拓扑图列表
    getConsumeGraphList(){
        console.log("keywords="+this.keywords);
        this.topoGraphs = null;
        let ngthis = this;
        $.ajax({
            type: 'POST',
            url: 'http://192.168.1.158:9999/webserver/consumeGraph/queryConsumeGraph.do',
            data: '',
            success: function (data:any) {
                if(data.data.code="000000"){
                ngthis.topoGraphs = data.data.resultSet;
                }
                this.keywords = '';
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
            //提交数据，保存成功后将生成的拓扑图信息返回（与编辑时获取的拓扑图信息相比只有拓扑JSON是空的）
            $.ajax({
                type: 'POST',
                url: 'http://192.168.1.158:9999/webserver/consumeGraph/addConsumeGraph.do',
                data: {"consumeGraphName":this.topoName,"description":this.topoDiscription},
                success: function (data:any) {
                    console.log(data);
                    // if(data.code=='000000'){
                        ngthis.type = 'new';
                        ngthis.topoGraphSelected = {
                                                    "Description": "aaa",
                                                    "TopologyJson": "",
                                                    "ConsumeGraphID": 120000003,
                                                    "ConsumeGraphLink": "cc",
                                                    "consumeGraphName": "120000003name"
                                                    };
                    // }else{
                    //     alert("保存失败，请检查！");
                    // }
                },
                dataType: 'json'
            });
        }
    }

    //点击编辑按钮
    editTopology(){
        this.type = 'edit';
    }

    //保存编辑、新增拓扑图
    saveTopology(){
        this.topoGraphSelected = null;
        this.type = 'small';
        //重新获取拓扑图列表
        this.getConsumeGraphList();
    }

    //取消保存
    cancelSaveTopology(){
        this.type = 'small';
        this.topoGraphSelected = null;
    }

    //重置是否可提交标记
    resertAdding(){
        this.isSubmit = 0;
        this.topoName = null;
        this.topoDiscription = null;
    }

    pageChange(event:any){
        if(this.currentPage!=event){
            this.currentPage = event;
            console.log("currentPage="+this.currentPage);
            let ngthis = this;
            if(this.currentPage==1){
                    $.ajax({
                    type: 'POST',
                    url: 'http://192.168.1.158:9999/mockjsdata/3/CMDB/getConsumeGraphList',
                    data: '',
                    success: function (data:any) {
                        ngthis.topoGraphs = data.data;
                    },
                    dataType: 'json'
                });
            }else{
                    $.ajax({
                    type: 'POST',
                    url: 'http://192.168.1.158:9999/mockjsdata/3/CMDB/getConsumeGraphListPage',
                    data: '',
                    success: function (data:any) {
                        ngthis.topoGraphs = data.data;
                    },
                    dataType: 'json'
                });
            }
        }
        
    }
    
    ngOnChanges(){
        
    }   
       
}