import { Component, OnInit, OnDestroy, OnChanges, AfterViewInit, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'codeMirror',
    templateUrl: './../view/codeMirror.component.html',
    styleUrls: ['../view/style.css']
})
export class CodeMirrorComponent implements OnInit, OnChanges, AfterViewInit {

    //脚本预览
    @Input()
    shellPreview: any = {}


    //脚本类型
    type: any = {}

    //代码实例
    editor: any

    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {

    }
    ngOnInit() {


    }

    ngOnChanges() {
        if (!this.shellPreview || this.shellPreview != {}) {
            if (!this.editor) {
                return
            } else {
                this.editor.setValue('')
                if (this.shellPreview.type == 'sh') {
                    this.type = 'shell'
                } else if (this.shellPreview.type == 'python') {
                    this.type = 'python'
                } else if (this.shellPreview.type == 'text/vbscript') {
                    this.type = 'vbs'
                }
                // this.editor = CodeMirror.fromTextArea(document.getElementById('editor'), {
                //     mode: this.type,
                //     lineNumbers: true,
                //     readOnly: true,
                //     theme: 'ambiance',
                //     autofocus: true
                // });
                setTimeout(() => {
                    this.editor.setSize('820px', '520px')
                    this.editor.setValue(this.shellPreview.content)
                    this.editor.setOption("mode", this.type);
                    this.editor.setOption("readOnly", true);
                    this.editor.refresh()
                }, 200);
                // this.editor.setOption('mode', this.type)
            }
        }
    }

    //选择脚本类型JS
    // var txt1 = $("#script_once_code").val();
    // var txt2 = '';
    // var txt3 = $("#code2").val();
    // $(".ck-code").click(function () {
    //     var txt = editor.getValue(); //editor.getValue()获取textarea中的值
    //     var lang = $(this).prop("id");
    //     if (lang == "script_once_type1") {
    //         editor.setOption("mode", "python");//editor.setOption()设置脚本类型
    //         editor.setValue(txt1);// editor.setValue()设置textarea中的值
    //     }
    //     else if (lang == "script_once_type2") {
    //         editor.setOption("mode", "shell");
    //         editor.setValue(txt2);
    //     }
    //     else if (lang == "script_once_type3") {
    //         editor.setOption("mode", "vbs");
    //         editor.setValue(txt2);
    //     }
    //     else if (lang == "script_once_type4") {
    //         editor.setOption("mode", "bat");
    //         editor.setValue(txt2);
    //     }
    //     else if (lang == "script_once_type5") {
    //         editor.setOption("mode", "powershell");
    //         editor.setValue(txt2);
    //     }
    //     else if (lang == "script_once_type6") {
    //         editor.setOption("mode", "sql");
    //         editor.setValue(txt2);
    //     }
    //     else {
    //         editor.setOption("mode", "perl");
    //         editor.setValue(txt3);

    //     }
    // }); 

    ngAfterViewInit() {
        this.editor = CodeMirror.fromTextArea(document.getElementById('editor'), {
            lineNumbers: true,
            indentUnit: 4, // 缩进单位，值为空格数，默认为2 。
            matchBrackets: true,
            theme: 'ambiance',
            autofocus: true
        });

    }


}
