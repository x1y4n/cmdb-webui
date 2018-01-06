import { NgModule } from '@angular/core';
import { NavSearchPipe } from './nav-search-filter.pipe'
@NgModule({
  declarations: [NavSearchPipe],
  exports: [NavSearchPipe]
})

export class SearchPipeModule { }
