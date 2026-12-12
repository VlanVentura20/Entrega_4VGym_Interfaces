import { Component, OnInit, signal, computed } from '@angular/core';
import { CardMonitor } from '../card-monitor/card-monitor';
import { PopUpNuevoMonitor } from '../pop-up-nuevo-monitor/pop-up-nuevo-monitor';
import { MonitorService } from '../services/monitor-service';
import { MonitorModel } from '../models/MonitorsModel';

@Component({
  imports: [CardMonitor, PopUpNuevoMonitor],
  selector: 'app-page-monitores',
  styleUrl: './page-monitores.scss',
  templateUrl: './page-monitores.html',
})
export class PageMonitores implements OnInit {

  monitores = signal<MonitorModel[]>([]);

  busqueda = signal('');

  paginaActual = signal(0);

  monitoresPorPagina = 6;

  mostrarPopup = signal(false);

  monitorSeleccionado = signal<MonitorModel | null>(null);

  monitoresFiltrados = computed(() => {
    return this.monitores().filter(monitor =>
      monitor.name.toLowerCase().includes(this.busqueda().toLowerCase())
    );
  });

  monitoresPaginados = computed(() => {
    const inicio = this.paginaActual() * this.monitoresPorPagina;

    return this.monitoresFiltrados().slice(
      inicio,
      inicio + this.monitoresPorPagina
    );
  });

  constructor(private monitorService: MonitorService) { }

  ngOnInit(): void {
    this.cargarMonitores();
  }

  cargarMonitores(): void {
    this.monitorService.getMonitors().subscribe({
      next: (datos) => {
        this.monitores.set(datos);
      }
    });
  }

  buscar(event: Event): void {
    const texto = (event.target as HTMLInputElement).value;

    this.busqueda.set(texto);
    this.paginaActual.set(0);
  }

  anterior(): void {
    if (this.paginaActual() > 0) {
      this.paginaActual.update(pagina => pagina - 1);
    }
  }

  siguiente(): void {
    const totalPaginas = Math.ceil(
      this.monitoresFiltrados().length / this.monitoresPorPagina
    );

    if (this.paginaActual() < totalPaginas - 1) {
      this.paginaActual.update(pagina => pagina + 1);
    }
  }

  crearMonitor(): void {
    this.monitorSeleccionado.set(null);
    this.mostrarPopup.set(true);
  }

  editarMonitor(monitor: MonitorModel): void {
    this.monitorSeleccionado.set(monitor);
    this.mostrarPopup.set(true);
  }

  eliminarMonitor(id: number): void {
    this.monitorService.deleteMonitor(id).subscribe({
      next: () => {
        this.monitores.update(monitores =>
          monitores.filter(monitor => monitor.id !== id)
        );

        const totalPaginas = Math.ceil(
          this.monitoresFiltrados().length / this.monitoresPorPagina
        );

        if (this.paginaActual() >= totalPaginas && this.paginaActual() > 0) {
          this.paginaActual.update(pagina => pagina - 1);
        }
      }
    });
  }

  cerrarPopup(): void {
    this.mostrarPopup.set(false);
    this.monitorSeleccionado.set(null);
  }

  monitorGuardado(): void {
    this.cerrarPopup();
    this.cargarMonitores();
  }
}