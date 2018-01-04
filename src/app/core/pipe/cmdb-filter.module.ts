import { NgModule } from '@angular/core';
import { NavSearchPipe } from './nav-search-filter.pipe'
@NgModule({
  declarations: [SearchPipe, NavSearchPipe],
  exports: [SearchPipe, NavSearchPipe]
})

export class SearchPipeModule { }
