import { NgModule }      from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { DynamicDetail }          from './detail.view';
import { DynamicTypeBuilder }     from './type.builder';
import { DynamicTemplateBuilder } from './template.builder';
import { RouterModule } from '@angular/router';

@NgModule({
  imports:      [ RouterModule ],
  declarations: [ DynamicDetail ],
  exports:      [ DynamicDetail],
  providers:[DynamicTemplateBuilder,
              DynamicTypeBuilder]
})

export class DynamicModule {

    static forRoot()
    {
        return {
            ngModule: DynamicModule,
            providers: [
              DynamicTemplateBuilder,
              DynamicTypeBuilder
            ], 
        };
    }
}