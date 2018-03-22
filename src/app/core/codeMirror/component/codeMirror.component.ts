import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'codeMirror',
    templateUrl: './../view/codeMirror.component.html',
    styleUrls: ['../view/style.css']
})
export class CodeMirrorComponent implements OnInit, OnChanges {

    //脚本预览
    @Input()
    shellPreview: any = {}


    //脚本类型
    type: string = ''

    //代码实例
    editor: any
    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {

    }
    ngOnInit() {
        this.editor = CodeMirror.fromTextArea($("#script_once_code")[0], { //script_once_code为你的textarea的ID号
            lineNumbers: false,//是否显示行号
            theme: 'erlang-dark',　//为codeMirror提供的设置风格的方法F
            lineWrapping: true, //是否强制换行
            readOnly: true,  // 是否只读，默认false
            autofocus: true
        });
    }

    ngOnChanges() {
        console.log(this.shellPreview)
        this.type = this.shellPreview.type == 'sh' && 'shell'; this.shellPreview.type == 'python' && 'python'; this.shellPreview.type == 'text/vbscript' && 'vbs';

        if (!this.editor) {
            return
        } else {
            //选择界面风格JS
            // $('#select').change(function () {
            //     var theme = $('#select').val();
            this.editor.setOption("value", 'kk'); // 文本域默认显示的文本               
            this.editor.setOption("mode", this.type);//默认脚本编码      
            // });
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
    }



}
