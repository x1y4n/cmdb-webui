import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PageNoroleComponent } from './page-norole.component';
import { PageNoroleRoutingModule } from './page-norole.routing.module';
import { CmdbElementsModule } from '../../core/elements/cmdb-elements.module';


@NgModule({
    imports: [PageNoroleRoutingModule, CommonModule, FormsModule, CmdbElementsModule],
    exports: [PageNoroleComponent],
    declarations: [PageNoroleComponent],
    providers: []
})
export class PageNoroleModule { }
