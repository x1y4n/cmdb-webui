import { NgModule } from '@angular/core';
import { SearchPipe } from './search-filter.pipe';
import { NavSearchPipe } from './nav-search-filter.pipe'
@NgModule({
  declarations: [SearchPipe, NavSearchPipe],
  exports: [SearchPipe, NavSearchPipe]
})

export class SearchPipeModule { }
