import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  opcionSeleccionada: string = 'actividades';

  seleccionarOpcion(opcion: string) {
    this.opcionSeleccionada = opcion;
  }
}
