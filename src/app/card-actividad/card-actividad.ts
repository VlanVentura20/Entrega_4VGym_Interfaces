import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-card-actividad',
  styleUrl: './card-actividad.scss',
  templateUrl: './card-actividad.html',
})
export class CardActividad {

  ocupada = input<boolean>(false);
  
}
