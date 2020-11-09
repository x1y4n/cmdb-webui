
import { NgModule } from '@angular/core';
import { CommonModule} from '@angular/common';
import { FormsModule, ReactiveFormsModule  } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { HttpClientModule } from '@angular/common/http';
import { ConfigmodifyMainComponent } from './component/configmodify-main.component'
import {ConfigModifyMainRoutingModule} from './configmodify-routing.module'
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgZorroAntdModule } from 'ng-zorro-antd';



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        ConfigModifyMainRoutingModule,
        NgZorroAntdModule,
        ReactiveFormsModule,
        HttpClientModule
        // BrowserAnimationsModule
    ],
    declarations: [ConfigmodifyMainComponent],
})
export class ConfigmodifyMainModule {}