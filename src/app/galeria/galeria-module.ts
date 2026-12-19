import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { GaleriaRoutingModule } from './galeria-routing-module';
import { FormsModule } from '@angular/forms';
import { GaleriaComponent } from './galeria-component/galeria-component';

@NgModule({
  declarations: [GaleriaComponent],
  imports: [CommonModule, GaleriaRoutingModule, FormsModule],
})
export class GaleriaModule {}
