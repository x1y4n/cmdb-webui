import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, AfterViewInit } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { Observable } from 'rxjs/Observable';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
// import { JstreeService } from '../service/jstree.service'

declare let config: any;
declare var toastr: any;
declare var $: any
@Component({
    selector: 'jstree',
    templateUrl: './../view/jstree.component.html',
    // providers: [JstreeService, CmdbService],
    styleUrls: ['../view/style.css']
})
export class JstreeComponent implements OnChanges, AfterViewInit {

    //唯一树标识
    id: string = Math.random().toString()

    //组织树数据
    sysTreeData: any = []
    //整理后数据
    dataSysTree: Array<any> = []

    @Input()
    treeChange: number

    //当前选中叶子节点传给父
    @Output()
    treeSelNodeID: EventEmitter<any> = new EventEmitter<any>()
    @Output()
    treeSelNode: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {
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
        console.log($("#jsTree"))
        this.showTree()


    }
    ngAfterViewInit() {
        console.log($("#jsTree"))
        // 
    }
    //组织树开始
    //刷新树
    refreshSysTree() {
        $('#jsTree').jstree(true).refresh();
    }

    //组织树数据
    showTree() {
        var curThis = this
        curThis.dataSysTree = []
        let url = 'authorityOrg/getOrganizationTree.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(response => {
            if (response["code"] == '000000') {
                let sysTreeData = response['data']
                curThis.treeSelNodeID.emit(sysTreeData[0]['OrganizationID'])
                curThis.traverse(sysTreeData)

                $('#jsTree').jstree({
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
                })
                
                $("#jsTree").on("changed.jstree", function (data: any) {
                    // alert(data.instance.get_node(data.selected).text);   //存储当前选中的区域的名称
                    // alert($('#jsTree').jstree(true).get_selected(true)[0]);
                    curThis.treeSelNodeID.emit($('#jsTree').jstree(true).get_selected(true)[0].id)
                    curThis.treeSelNode.emit($('#jsTree').jstree(true).get_selected(true)[0])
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
            node['organizationKind'] = value["OrganizationKind"]
            node['organizationCode'] = value['OrganizationCode']
            node['comment'] = value['Comment']
            if (node["id"] == '#') {
                node["state"] = '{ "opened" : true }';
                node["state"] = '{ "selected" : true }';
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

    ngOnChanges() {
        $('#jsTree').jstree("destroy")
        this.showTree()
    }


}