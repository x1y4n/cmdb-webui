import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { AuthorityMainComponent } from './component/authority-main.component'
import {AuthorityMainRoutingModule} from './authority-main-routing.module'
import { CmdbAuthoritytModule } from '../../authority/cmdb-authority.module'



@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        HttpModule,
        AuthorityMainRoutingModule,
        CmdbAuthoritytModule
    ],
    declarations: [AuthorityMainComponent],
})
export class AuthorityMainModule { }