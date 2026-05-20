import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  elementos: any[] = [];
  estado: 'pendiente' | 'cargando' | 'listo' = 'pendiente';
  private timeoutId: any = null;

  get textoBoton(): string {
    return this.estado === 'listo' ? 'Borrar' : 'Cargar';
  }

  get botonDeshabilitado(): boolean {
    return this.estado === 'cargando';
  }

  accionBoton(): void {
    if (this.estado === 'listo') {
      this.borrarDatos();
    } else if (this.estado === 'pendiente') {
      this.cargarDatos();
    }
  }

  private cargarDatos(): void {
    if (this.estado !== 'pendiente') return;

    this.estado = 'cargando';

    this.timeoutId = setTimeout(() => {
      this.elementos = [
        { nombre: 'Dios' },
        { nombre: 'Te' },
        { nombre: 'Ama' },
      ];
      this.estado = 'listo';
      this.timeoutId = null;
    }, 2000);
  }

  private borrarDatos(): void {
    if (this.estado !== 'listo') return;

    this.elementos = [];
    this.estado = 'pendiente';

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
  }

  ngOnDestroy(): void {
    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }
  }
}

