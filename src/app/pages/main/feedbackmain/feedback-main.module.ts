
import { NgModule } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { HttpClientModule } from '@angular/common/http';
import { FeedbackMainComponent } from './component/feedback-main.component'
import {FeedbackMainRoutingModule} from './feedback-main-routing.module'
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from 'ng-zorro-antd';



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        FeedbackMainRoutingModule,
        NgZorroAntdModule,
        ReactiveFormsModule,
        HttpClientModule
        // BrowserAnimationsModule
    ],
    declarations: [FeedbackMainComponent],
})
export class FeedbackMainModule {}