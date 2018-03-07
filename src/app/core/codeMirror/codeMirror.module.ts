import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'
import { CodeMirrorComponent } from './component/codeMirror.component'

@NgModule({
    imports: [CommonModule, FormsModule],
    exports: [CodeMirrorComponent],
    declarations: [CodeMirrorComponent],
    providers: [],
})
export class CodeMirrorModule {

}
