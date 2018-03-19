import { Component, OnInit, OnDestroy, OnChanges, Input, EventEmitter, Output, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
declare var CodeMirror: any
declare var $: any
@Component({
    selector: 'codeMirror',
    templateUrl: './../view/codeMirror.component.html',
    styleUrls: ['../view/style.css']
})
export class CodeMirrorComponent implements OnInit {

    //脚本预览
    @Input()
    shellPreview: string = ''

    constructor(
        private route: ActivatedRoute,
        private router: Router
    ) {

    }

    ngOnInit() {


        //代码编辑
        let editor = CodeMirror.fromTextArea($("#script_once_code")[0], { //script_once_code为你的textarea的ID号
            value: this.shellPreview,  // 文本域默认显示的文本
            lineNumbers: true,//是否显示行号
            mode: "python",　//默认脚本编码
            lineWrapping: true, //是否强制换行
            readOnly: true,  // 是否只读，默认false
        });
        //选择界面风格JS
        // $('#select').change(function () {
        //     var theme = $('#select').val();
        //     editor.setOption("theme", theme); //editor.setOption()为codeMirror提供的设置风格的方法
        // });

        //选择脚本类型JS
        var txt1 = $("#script_once_code").val();
        var txt2 = '';
        var txt3 = $("#code2").val();
        $(".ck-code").click(function () {
            var txt = editor.getValue(); //editor.getValue()获取textarea中的值
            var lang = $(this).prop("id");
            if (lang == "script_once_type1") {
                editor.setOption("mode", "python");//editor.setOption()设置脚本类型
                editor.setValue(txt1);// editor.setValue()设置textarea中的值
            }
            else if (lang == "script_once_type2") {
                editor.setOption("mode", "shell");
                editor.setValue(txt2);
            }
            else if (lang == "script_once_type3") {
                editor.setOption("mode", "vbs");
                editor.setValue(txt2);
            }
            else if (lang == "script_once_type4") {
                editor.setOption("mode", "bat");
                editor.setValue(txt2);
            }
            else if (lang == "script_once_type5") {
                editor.setOption("mode", "powershell");
                editor.setValue(txt2);
            }
            else if (lang == "script_once_type6") {
                editor.setOption("mode", "sql");
                editor.setValue(txt2);
            }
            else {
                editor.setOption("mode", "perl");
                editor.setValue(txt3);

            }
        });
    }



}
