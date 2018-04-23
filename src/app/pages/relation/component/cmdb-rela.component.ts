import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output } from '@angular/core';
import { SafeHtml, DomSanitizer } from '@angular/platform-browser';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs/Subscription';
import { RelaService } from '../rela-service.service'
declare var toastr: any;
declare var config: any;
declare var swal: any;


@Component({
    selector: 'cmdb-rela',
    templateUrl: './../view/cmdb-rela.component.html',
    styleUrls: ['./style.css']
})
export class CmdbRelaComponent {
    //页面的高度自适应
    pageHeight: number
    tabHeight: number

    //选中的关系
    selectRela: any = {}
    //当前操作
    deal: string = ''

    colors: Array<any> = []

    //线条样式
    lineStyle: Array<any> = [{
        value: 'arc',
        name: '不是直线',
        url: '../../../../../src/assets/img/toolbar/arcchangeLinkType.png'
    }, {
        value: 'flexional',
        name: '这是什么线',
        url: '../../../../../src/assets/img/toolbar/flexionalchangeLinkType.png'
    }, {
        value: 'orthogonal',
        name: '这个呢，，',
        url: '../../../../../src/assets/img/toolbar/changeLinkType.png'
    }, {
        value: 'extend.top',
        name: '什么顶线？',
        url: '../../../../../src/assets/img/toolbar/extend.topchangeLinkType.png'
    }, {
        value: 'extend.left',
        name: '什么左线？',
        url: '../../../../../src/assets/img/toolbar/extend.leftchangeLinkType.png'
    }, {
        value: 'extend.right',
        name: '什么右线？',
        url: '../../../../../src/assets/img/toolbar/extend.rightchangeLinkType.png'
    }, {
        value: 'extend.bottom',
        name: '什么地线？',
        url: '../../../../../src/assets/img/toolbar/extend.bottomchangeLinkType.png'
    }]

    //线条虚实
    linePattern: Array<any> = [{
        value: '[10,0]',
        name: '实线',
        url: '../../../../../src/assets/img/toolbar/changeLinkPattern.png'
    }, {
        value: '[2,2]',
        name: '虚线1',
        url: '../../../../../src/assets/img/toolbar/dash1changeLinkPattern.png'
    }, {
        value: '[4,4]',
        name: '虚线2',
        url: '../../../../../src/assets/img/toolbar/dash2changeLinkPattern.png'
    }, {
        value: '[6,6]',
        name: '虚线3',
        url: '../../../../../src/assets/img/toolbar/dash3changeLinkPattern.png'
    }, {
        value: '[8,8]',
        name: '虚线4',
        url: '../../../../../src/assets/img/toolbar/dash4changeLinkPattern.png'
    }, {
        value: '[10,10]',
        name: '虚线5',
        url: '../../../../../src/assets/img/toolbar/dash5changeLinkPattern.png'
    }]

    //结果存放
    resultSet: any = {
        name: '',
        'link.des': '',
        'link.color': '',
        'link.width': '',
        'link.style': '',
        'link.pattern': ''
    }

    constructor(
        private CmdbService: CmdbService,
        private RelaService: RelaService,
        private router: Router
    ) { }

    ngOnInit() {
        this.pageHeight = document.documentElement.clientHeight - 105
        this.tabHeight = document.documentElement.clientHeight - 145

        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 105
                this.tabHeight = document.documentElement.clientHeight - 145
                // console.log(this.pageHeight);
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

        this.colors = config.linkColor
        this.RelaService.getSelRela().subscribe(rela => {
            if (rela == 'new') {
                this.deal = 'new'
                this.resultSet = {
                    name: '',
                    'link.des': '',
                    'link.color': 'red',
                    'link.width': '1px',
                    'link.style': 'arc',
                    'link.pattern': '0',
                    ralationshipTypeID: ''
                }
            } else {
                this.deal = 'edit'
                this.selectRela = rela
                this.resultSet.name = rela['ralationshipTypeName']
                this.resultSet.ralationshipTypeID = rela['ralationshipTypeID']
                this.resultSet['link.color'] = rela['styleObject'] && rela['styleObject']['link.color'] || ''
                this.resultSet['link.width'] = rela['styleObject'] && rela['styleObject']['link.width'] || ''
                this.resultSet['link.pattern'] = rela['styleObject'] && rela['styleObject']['link.pattern'] || ''
                this.resultSet['link.des'] = rela['styleObject'] && rela['styleObject']['link.des'] || ''
                this.resultSet['link.style'] = rela['styleObject'] && rela['styleObject']['link.style'] || ''
                console.log(rela)
                console.log(this.resultSet)
            }
        })
    }

    //选择线条样式
    selectLineStyle(value: any) {
        this.resultSet['link.style'] = value
    }

    //选择线条虚实
    selectLinePattern(value: any) {
        this.resultSet['link.pattern'] = value
    }

    // 选择线条颜色
    selectLineColor(value: any) {
        this.resultSet['link.color'] = value
    }

    //保存
    saveRela() {
        console.log(this.resultSet)
        if (this.resultSet['name'] == '' || !(/^[\u4e00-\u9fa5]+$/.test(this.resultSet['name']))) {
            toastr["warning"]("请输入正确的关系名称", "模型关系");
        } else {
            let name = this.resultSet.name
            let url = 'ralationship/addRalationshipType.do'
            let result = {}
            if (this.resultSet.ralationshipTypeID == '') {
                // 新建关系
                result['ralationshipTypeName'] = this.resultSet.name
            } else {
                result['ralationshipTypeID'] = this.resultSet.ralationshipTypeID
            }
            let obj = {
                'link.color': this.resultSet.color,
                'link.width': this.resultSet.width,
                'link.pattern': this.resultSet.pattern,
                'link.des': this.resultSet.des,
                'link.style': this.resultSet.style
            }
            result['style'] = JSON.stringify(obj)
            result['isSystemDefined'] = 0
            let param = '&addJson=' + JSON.stringify(result)
            this.CmdbService.postDataByFullUrl(url, param).subscribe(data => {
                if (data['code'] == '000000') {
                    swal("保存成功", "", "success");
                    this.RelaService.setSaveRela(name)
                } else {
                    swal("保存失败", data.message, "error")
                }
            })
        }
    }


}