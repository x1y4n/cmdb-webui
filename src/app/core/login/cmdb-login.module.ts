import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CmdbLoginComponent }   from './component/cmdb-login.component';
import { CmdbLoginRoutingModule }   from './cmdb-login-routing.module';

@NgModule({
    imports: [ FormsModule, CommonModule, CmdbLoginRoutingModule ],
    declarations: [CmdbLoginComponent],
})
export class CmdbLoginModule { }
