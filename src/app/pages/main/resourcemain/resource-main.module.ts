
import { NgModule } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { HttpClientModule } from '@angular/common/http';
import { ResourceMainComponent } from './component/resource-main.component'
import {ResourceMainRoutingModule} from './resource-main-routing.module'
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from 'ng-zorro-antd';



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        ResourceMainRoutingModule,
        NgZorroAntdModule,
        ReactiveFormsModule,
        HttpClientModule
        // BrowserAnimationsModule
    ],
    declarations: [ResourceMainComponent],
})
export class ResourceMainModule {}