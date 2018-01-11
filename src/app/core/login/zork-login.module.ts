import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ZorkLoginComponent }   from './component/zork-login.component';

@NgModule({
    imports: [ FormsModule, CommonModule ],
    exports: [ ZorkLoginComponent ],
    declarations: [ZorkLoginComponent],
    providers: [],
})
export class ZorkLoginModule { }
