import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { StoreMainComponent } from './component/store-main.component'
import {StoreMainRoutingModule} from './store-main-routing.module'
import { CmdbStoreModule } from '../../storehouse/cmdb-store.module';



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        StoreMainRoutingModule,
        CmdbStoreModule
    ],
    declarations: [StoreMainComponent],
})
export class StoreMainModule { }