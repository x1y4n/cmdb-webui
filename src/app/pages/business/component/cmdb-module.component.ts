import { Component, OnInit, Input, EventEmitter, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Jsonp } from '@angular/http';
import { FileUploader, FileSelectDirective } from 'ng2-file-upload';
import { Router, ActivatedRoute } from '@angular/router';
import { CmdbService } from '../../../core/service/cmdb-service.service';
import { ZorkPagingComponent } from '../../../core/paging/component/zork-paging.component'
declare var $: any;
@Component({

    selector: 'cmdb-module',
    templateUrl: '../view/cmdb-module.component.html'
})
export class CmdbModuleComponent implements OnInit, OnChanges {



    uploader: FileUploader = new FileUploader({
        url: "moduleAttributes/importAttribute.do",
        method: "POST",
        allowedFileType: ['xls'],
        allowedMimeType: ['xls/xlsx'],
        removeAfterUpload: true,
        isHTML5: false,
        autoUpload: false
    });

    //初始化页面
    isOninit: number = 1;
    //切换tab页面
    show: number = 1;

    //模型数据
    data: Array<any>;

    //接父组件传来的tabid
    @Input()
    tabInfos: any;

    //属性列表为空时将编辑显示新建
    onlyNew: number = 1


    //关系列表展现方式 1为表格 2为图形
    relaTabFlag: number = 1

    //模型关系数据
    relaData: Array<any> = []
    //所有模型关系
    allRelaData: Array<any> = []
    //所有模型
    allModule: Array<any> = []

    //显示文件选择 1属性 2实例
    upFile1: boolean = false
    upFile2: boolean = false

    //创建模型关系
    newRelaData: object = {}

    //模型实例数据
    moduleInstance: Array<any> = []
    //模型实例Name
    moduleInstanceName: Array<any> = []
    //新建模型实例
    newModuleIns: object = {}

    //模型实例分页
    curPage: number = 1
    totalPage: number = 1
    pageLength: number = 10
    selectPage: number = 1

    constructor(private router: Router, private CmdbService: CmdbService, private route: ActivatedRoute, private jsonp: Jsonp) {
        this.isOninit = 1
    }


    ngOnInit() {

    }

    //nav改变传递moduleID显示相应模型数据
    ngOnChanges() {
        if (this.tabInfos && this.tabInfos != undefined) {
            this.isOninit = 2
            this.showData()
            this.getModuleRale()
            this.getmoduleInstance()
            this.getAllModule()
            this.getAllRela()
        }
    }

    //显示模型属性数据
    showData() {
        this.moduleInstanceName = []
        let url = 'moduleAttributes/getAttributesList.do?moduleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.data = data['data'];
                if (this.data.length == 0) {
                    this.onlyNew = 2
                } else {
                    this.onlyNew = 1
                    for (let i in this.data) {
                        this.moduleInstanceName.push(this.data[i].attributesName)
                    }
                }
            } else {
            }

        });
        // this.data = data['data'];
    }

    //切换tab
    showOrNot(state: number) {
        state == 1 ? this.showData() : state == 2 ? this.getModuleRale() : (this.curPage = 1, this.getmoduleInstance())
        this.show = state
    }

    //退出编辑属性定义
    cancelEdit() {
        this.show = 1
        this.showData()
    }

    //新建属性定义
    addNewAttr() {
        let obj = {
            "attributesName": '',
            "attributesType": '',
            "createTime": new Date().valueOf(),
            "createUser": "admin",
            "isCode": false,
            "isRequired": false,
            "islabel": false,
            "issable": true,
            "length": 0,
            "level": this.data.length + 1,
            "moduleID": this.tabInfos
        }
        this.data.push(obj)
    }

    //保存属性
    saveModelAttr() {
        let checkFlag = false
        for (let i in this.data) {
            if (this.data[i]['attributesName'] == '' || this.data[i]['attributesName'] == undefined || !(/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(this.data[i]['attributesName']))) {
                alert('请输入正确的属性名')
                document.getElementsByName("attributesName")[0].focus();
                return checkFlag = false
            } else if (this.data[i]['attributesType'] == '' || this.data[i]['attributesType'] == undefined) {
                alert('属性类型不可为空')
                document.getElementsByName("attributesType")[0].focus();
                return checkFlag = false
            } else {
                checkFlag = true
            }
        }
        if (checkFlag = true) {
            let url = 'moduleAttributes/modifyAttributes.do?moduleID=' + this.tabInfos
            let params = '&attributes=' + JSON.stringify(this.data)
            this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
                if (data["code"] == "000000") {
                    alert('保存属性成功')
                    this.showData()
                    this.show = 1
                } else {
                    alert(data['massage'])

                }
            })
        } else {
            return false
        }
    }

    //删除行
    removeModelRow(sel: any) {
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                this.data.splice(i, 1);
                this.data.forEach(function (arr, i) {
                    arr['level'] = i + 1
                })
            }
        }

    }

    //上移row
    upRow(sel: any) {
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                if (i == 0) {
                    break;
                }
                let reRow = this.data.splice(i - 1, 2)
                reRow.reverse()
                reRow[0]['level'] = (reRow[0]['level'] - 1)
                reRow[1]['level'] = (reRow[1]['level'] + 1)
                this.data.splice(i - 1, 0, reRow[0])
                this.data.splice(i, 0, reRow[1])
                break;
            }

        }
    }

    //下移row
    downRow(sel: any) {
        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i]['attributesID'] == sel.attributesID) {
                if (i == this.data.length - 1) {
                    break;
                }
                let reRow = this.data.splice(i, 2)
                reRow.reverse()
                reRow[0]['level'] = (reRow[0]['level'] - 1)
                reRow[1]['level'] = (reRow[1]['level'] + 1)
                this.data.splice(i, 0, reRow[0])
                this.data.splice(i + 1, 0, reRow[1])
                break;
            }
        }
    }



    //获取模型关系
    getModuleRale() {
        let url = 'ralationship/getModuleRalationshipList.do?selectedModuleID=' + this.tabInfos
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.relaData = data['data']
            } else {

            }
        })



    }

    //获取所有模型关系类型
    getAllRela() {
        let url = 'ralationship/getRalationshipTypeList.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allRelaData = data['data']
            } else {

            }
        })
    }

    //获取所有模型
    getAllModule() {
        let url = 'module/getModules.do'
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data["code"] == "000000") {
                this.allModule = data['data']
            } else {

            }
        })
    }


    //新建模型建关系
    newRela() {
        if (this.allRelaData.length > 0 && this.allModule.length > 0 && this.tabInfos != undefined) {
            this.newRelaData = {
                "ralationshipTypeID": this.allRelaData[0]['ralationshipTypeID'],
                "selectedModuleID": this.tabInfos,
                "ralationshipModuleID": this.allModule[0]['moduleID'],
                "ralationshipLevel": 0,
                "limitCodition": 0,
                "isSystemDefined": false
            }
        } else {
            return false
        }
    }


    //保存新建模型间关系
    saveRela() {
        let url = 'ralationship/addModuleRalaitionship.do'
        let params = 'addJson=' + JSON.stringify(this.newRelaData)
        this.CmdbService.postDataByFullUrl(url, params).subscribe(data => {
            if (data['code'] == '000000') {
                $('#newRelaModal').modal('hide')
                alert('新建模型关系成功')
                this.getModuleRale()
            } else {
                alert(data['massage'])
            }
        })
    }

    //删除模型间关系
    deleteMouRela(id: any) {
        if (confirm('确定要删除该关系吗？')) {
            let url = 'ralationship/deleteModuleRalaitionship.do?ralationshipID=' + id
            this.CmdbService.getDataByFullUrl(url).subscribe(data => {
                if (data["code"] == "000000") {
                    this.getModuleRale()
                    alert('删除成功')
                } else {
                    alert(data['massage'])

                }
            })
        } else {
            return false
        }
    }

    //切换模型关系展示方式
    relaTab(ind: number) {
        //ind为1是表格展示
        ind == 1 ? this.relaTabFlag = 1 : this.relaTabFlag = 2
    }



    //模型实例页分页
    pageChange(selectPage: any) {
        // alert(selectPage);
        this.selectPage = Number(selectPage);
        this.getmoduleInstance()
    }

    //获取模型实例数据表
    getmoduleInstance() {
        //清空数组
        this.moduleInstance = []
        let url = 'instance/queryInstance.do?moduleID=' + this.tabInfos + '&pageSize=10&pageNum=' + this.selectPage
        this.CmdbService.getDataByFullUrl(url).subscribe(data => {
            if (data['code'] == '000000') {
                this.moduleInstance = data['data']['resultSet']
                this.totalPage = data['data'].pageCount
                this.curPage = data['data'].curPage
            }
        })
    }

    //新建模型实例
    newModalInstance() {
        this.newModuleIns = {
            "moduleID": this.tabInfos,
            "createTime": new Date().valueOf(),
            "createUser": "admin"
        }
        for (let i in this.data) {
            this.newModuleIns[this.data[i]['attributesName']] = ''
        }
        console.log('新建模型实例' + this.newModuleIns)
    }

    //保存新建模型实例
    saveInstance() {
        let url = 'instance/addInstance.do?'
        let params = 'instance='
    }


    //导入 1属性 2实例
    importModule(ind: number, flag: boolean, event: any) {
        if (ind = 1) {
            this.upFile1 = flag
            console.log(this.uploader.queue)
            let files: FileList = event.target.files
            console.log(files)
            // let files = event.target.files
            // // fileItem: FileItem
            // console.log(event.target.value);
            // console.log(event.target.files[0]);
            this.uploader.addToQueue(event.target.files)
            // this.uploader.addToQueue(files[0])
            // // this.uploader.addToQueue(fileItem: FileItem)
            // // console.log(fileItem)
            // console.log(this.uploader)
        } else {
            //实例
            this.upFile2 = flag
        }
    }
    //隐藏上传btn
    disUploadBtn(ind: number, flag: boolean) {
        if (ind == 1) {
            this.upFile1 = flag
        } else {
            this.upFile2 = flag
        }
    }
    // 定义事件，上传文件     
    uploadfile(ind: number) {
        console.log(this.uploader.queue[0])
        // 开始上传     
        if (ind == 1) {
            this.uploader.queue[0].onSuccess = (response, status, headers) => {
                // 上传文件成功 
                if (status == 200) {
                    // 上传文件后获取服务器返回的数据
                    let tempRes = JSON.parse(response);
                    alert('上传成功')
                } else {
                    // 上传文件后获取服务器返回的数据错误 
                }
                // this.uploader.queue[0].upload(); // 开始上传
                this.uploader.uploadAll()
            }
        } else {
            //实例
        }

    }

    //取消上传
    cancelload() {
        this.uploader.clearQueue()
    }



    //导出 1属性 2实例
    exportModule(ind: number) {
        if (ind == 1) {
            let url = 'moduleAttributes/exportAttribute.do?moduleID=' + this.tabInfos
            this.CmdbService.getFileByFullUrl(url)
                .subscribe(Response => {
                    console.log(Response)
                    if (Response._body.type == 'application/x-msdownload') {
                        var blob = new Blob([Response], { type: "application/vnd.ms-excel" });
                        var objectUrl = URL.createObjectURL(blob);
                        window.open(objectUrl)
                    } else {
                        alert(Response['message'])
                    }
                })
        } else {
            //实例
        }
    }

    //下载模板 1属性 2实例
    downLoadSimple(ind: number) {
        if (ind == 1) {
            let url = 'moduleAttributes/downloadAttribute.do'
            this.CmdbService.getFileByFullUrl(url)
                .subscribe(Response => {
                    if (Response._body.type == 'application/x-msdownload') {
                        var blob = new Blob([Response], { type: "application/vnd.ms-excel" });
                        var objectUrl = URL.createObjectURL(blob);
                        window.open(objectUrl)
                    } else {
                        alert(Response['message'])
                    }
                })
        } else {
            //实例
        }
    }
}