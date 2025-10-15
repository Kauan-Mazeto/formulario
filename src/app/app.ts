import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('exemplo-formulario');

  contador = 0;
  exibir = true;
  produtos = ['Arroz', 'Feijão', 'Macarrão', 'Carne', 'Frango'];
  navegador = inject(Router);

  incrementar() {
    this.contador++;
  }

  decrementar() {
    this.contador--;
  }

  navegarFormulario() {
    this.navegador.navigate(['/formulario']);
  }
}
