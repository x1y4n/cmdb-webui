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

    @Input()
    treeData: any = []

    //当前选中叶子节点传给父
    @Output()
    treeSelNodeID: EventEmitter<any> = new EventEmitter<any>()
    @Output()
    treeSelNode: EventEmitter<any> = new EventEmitter<any>()

    constructor(private router: Router, private sanitizer: DomSanitizer, private route: ActivatedRoute, private CmdbService: CmdbService) {

    }


    ngOnInit() {
        toastr.options = {
            "closeButton": true,          //是否显示关闭按钮（提示框右上角关闭按钮）
            "debug": true,               //是否为调试
            "positionClass": "toast-bottom-right",  //消息框在页面显示的位置
            "onclick": null,              //点击消息框自定义事件
            "showDuration": "1000",      //显示动作的时间
            "hideDuration": "1000",      //隐藏动作的时间
            "timeOut": "5000",
            "extendedTimeOut": "1000",
            "showEasing": "swing",
            "hideEasing": "linear",
            "showMethod": "fadeIn",    //显示的方式
            "hideMethod": "fadeOut"   //隐藏的方式
        }
        console.log($("#jsTree"))
        // this.traverse(this.treeData)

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

        let url = 'authorityOrg/getDCAndITOrganizationTree.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(response => {
            if (response["code"] == '000000') {
                // let sysTreeData = response['data']
                // curThis.treeSelNodeID.emit(sysTreeData[0]['OrganizationID'])
                // curThis.traverse(sysTreeData)
                curThis.traverse(curThis.treeData)
                $('#jsTree').jstree({
                    'plugins': ["contextmenu", "dnd", "massload", "unique",
                        "changed", "conditionalselect", "search", "types", "state", "core"],
                    'types': {
                        'default': {
                            // 'icon': false , // 删除默认图标
                            // "icon": "../../../../../src/assets/img/zhuji2.png"
                            "icon": "resource/img/zhuji2.png"
                        },
                    },
                    'core': {
                        'multiple': true,  // 可否多选
                        'data': this.dataSysTree, // 生成节点的数据，nodeData是后台返回的JSON数据
                        'dblclick_toggle': true,  //允许tree的双击展开
                        "check_callback": true,

                    },
                    'state': {
                        "opened": true,

                    },


                })
                // $('#jsTree').jstree().open_all(sysTreeData);
                console.log("kkkkk===")
                console.log(this.dataSysTree)


                $("#jsTree").on("changed.jstree", function (data: any) {
                    // alert(data.instance.get_node(data.selected).text);   //存储当前选中的区域的名称
                    // alert($('#jsTree').jstree(true).get_selected(true)[0]);
                    if ($('#jsTree').jstree(true).get_selected(true)[0]) {
                        curThis.treeSelNodeID.emit($('#jsTree').jstree(true).get_selected(true)[0].id)
                        curThis.treeSelNode.emit($('#jsTree').jstree(true).get_selected(true)[0])
                    }

                }).jstree()
            }
        })

        console.log(JSON.stringify(curThis.sysTreeData))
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
            if (node["parent"] == '#') {
                // node["state"] = '{ "opened" : true }';
                // node["state"] = '{ "selected" : true }';
                node["state"] = '{ "disabled" : false }';
            }
            curThis.dataSysTree.push(node);
            if (value["Children"] && value["Children"].length > 0) {
                this.traverse(value["Children"]);
            }
        })

    }


    //组织树over

    ngOnChanges() {
        // $('#jsTree').jstree("destroy")
        // this.showTree()
        $("#jsTree").jstree("deselect_all", true);
        // id是选中的节点id，然后后面的一个参数 true表示的是不触发默认select_node.change的事件 
        $('#jsTree').jstree('select_node', this.treeChange/* , true */);

    }


}