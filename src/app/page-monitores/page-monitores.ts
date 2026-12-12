import { Component } from '@angular/core';
import { CardMonitor } from '../card-monitor/card-monitor';

@Component({
  imports: [CardMonitor],
  selector: 'app-page-monitores',
  styleUrl: './page-monitores.scss',
  templateUrl: './page-monitores.html',
})
export class PageMonitores {
  siguiente() {
  }
  crearMonitor() {
  }
  anterior() {
  }
  editarMonitor() {
  }
  eliminarMonitor() {
  }
  monitores = [
    {
    },
    {
    },
    {
    },
  ];
}
