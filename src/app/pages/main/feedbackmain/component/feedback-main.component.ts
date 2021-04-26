import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { UploadFile } from 'ng-zorro-antd';

declare var $: any;
declare var config: any;
declare var toastr: any;
@Component({
    selector: 'feedback-main',
    templateUrl: './../view/feedback-main.component.html',
    styleUrls: ['./style.css']
})
export class FeedbackMainComponent implements OnInit {

    constructor() {
    }

    //页面的高度自适应
    pageHeight: number
    tabHeight: number


    selectedType = '数据类'
    tip = ""
    typeList = ["数据类","体验类","功能类","界面类"];
    uploading = false

    fileList: UploadFile[] = [];
    ngOnInit() {
 
        this.pageHeight = document.documentElement.clientHeight - 110
        // 页面监听
        Observable.fromEvent(window, 'resize')
            .debounceTime(100) // 以免频繁处理
            .subscribe((event) => {
                // 这里处理页面变化时的操作
                this.pageHeight = document.documentElement.clientHeight - 110
                // console.log(this.pageHeight);
            });
    }
    beforeUpload = (file: UploadFile) => {
        let acceptType = ['application/vnd.ms-excel','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'text/plain']
        if (acceptType.indexOf(file.type) === -1) {
          toastr["warning"]("请上传excel、csv、txt格式附件", "提示：");
          return false
        }
        const isLt2M = file.size / 1024 / 1024 / 10 < 1;
        if (!isLt2M) {
          toastr["warning"]("附件过大，请限制在10M以内", "提示：");
          return false;
        }
        this.fileList = []
        this.fileList.push(file);
        return false;
    }

    handleUpload(): void {
        let that = this
        if(that.tip.trim().length == 0&&that.fileList.length == 0){
            toastr["warning"]("无任何反馈内容", "提示：");
            return
        }
        const formData = new FormData();
        this.fileList.forEach((file: any) => {
            formData.append('feedbackAttachment', file);
        });
        formData.append('feedbackContent', that.tip);
        formData.append('feedbackType', that.selectedType);
        this.uploading = true;
        var xhr = new XMLHttpRequest();
        xhr.open('post', config.webServer + 'usageFeedback/add.do', true);

        xhr.responseType = "blob"; // 返回类型blob
        xhr.withCredentials = true;
        xhr.send(formData)


        xhr.onreadystatechange = function () {
            if (xhr.readyState == 4 && xhr.status == 200) {
                that.uploading = false
                toastr["success"]("提交成功", "提示：");
                that.tip = ""
                that.selectedType = "数据类"
                that.fileList = []
            }
        };

    }
}