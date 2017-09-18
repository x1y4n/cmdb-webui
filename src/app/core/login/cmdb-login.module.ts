import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CmdbLoginComponent }   from './component/cmdb-login.component';

@NgModule({
    imports: [ FormsModule, CommonModule ],
    exports: [ CmdbLoginComponent ],
    declarations: [CmdbLoginComponent],
    providers: [],
})
export class CmdbLoginModule { }
