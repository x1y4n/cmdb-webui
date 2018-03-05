import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpModule } from '@angular/http';
import { RouterModule } from '@angular/router';
import { CmdbService } from '../../core/service/cmdb-service.service';
import { CmdbStepComponent } from './component/cmdb-step.component'





@NgModule({
    imports: [CommonModule, RouterModule, FormsModule, HttpModule],
    exports: [CmdbStepComponent],
    declarations: [CmdbStepComponent],
    providers: [CmdbService]
})
export class CmdbStepModule { }