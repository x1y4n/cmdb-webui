import { Component,Compiler, ComponentFactory, NgModule, Input, Injectable} from '@angular/core';
import { JitCompiler } from '@angular/compiler';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { JitCompilerFactory } from '@angular/compiler';
export interface IHaveDynamicData { 
     entity: any;
}

@Injectable()
export class DynamicTypeBuilder {
  constructor(
    // protected compiler: JitCompiler
  ) {}
    
  private compiler: Compiler = new JitCompilerFactory([{useDebug: false, useJit: true}]).createCompiler();
  private _cacheOfFactories: {[templateKey: string]: ComponentFactory<IHaveDynamicData>} = {};
  
  public createComponentFactory(template: string)
    : Promise<ComponentFactory<IHaveDynamicData>> {

    let factory = this._cacheOfFactories[template];

    if (factory) {
        return new Promise((resolve) => {
            resolve(factory);
        });
    }
    
    let type   = this.createNewComponent(template);
    let module = this.createComponentModule(type);
    
    return new Promise((resolve) => {
        this.compiler
            .compileModuleAndAllComponentsAsync(module)
            .then((moduleWithFactories) =>
            {
                factory = moduleWithFactories.componentFactories.find(cf => cf.componentType == type);
                this._cacheOfFactories[template] = factory;
                resolve(factory);
            });
    });
  }
  
  protected createNewComponent (tmpl:string) {
      @Component({
          selector: 'dynamic-component',
          template: tmpl,
          styles:[`
              .nav-li:hover>a{
                background:#509ae4!important;
              }
              .navbar-nav>li>a:hover{
                background:#509ae4!important;
              }
              .navbar-nav>li:hover>a{
                background:#509ae4!important;
              }
              .nav-li>a:hover{
                background:#509ae4!important;
              }

              .top-active>a{
                background:#68a6ef;
              }
          `]
      })
      class CustomDynamicComponent  implements IHaveDynamicData {
          @Input()  public entity: any;
          setEntity(entity:any) {
              this.entity = entity;
          }
      };
      return CustomDynamicComponent;
  }
  protected createComponentModule (componentType: any) {
      @NgModule({
        imports: [
            CommonModule
            ,RouterModule
        ],
        declarations: [
          componentType
        ],
      })
      class RuntimeComponentModule
      {
      }
      return RuntimeComponentModule;
  }
}