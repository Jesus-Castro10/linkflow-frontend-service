import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RedirectRoutingModule } from './redirect-routing.module';
import { RedirectComponent } from './redirect.component';
import { RedirectLoaderComponent } from './components/redirect-loader/redirect-loader.component';


@NgModule({
  declarations: [
    RedirectComponent,
    RedirectLoaderComponent
  ],
  imports: [
    CommonModule,
    RedirectRoutingModule
  ]
})
export class RedirectModule { }
