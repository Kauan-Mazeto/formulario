import { Component, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-teste-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './teste-formulario.component.html',
  styleUrls: ['./teste-formulario.component.scss']
})
export class TesteFormularioComponent {
  protected readonly title = signal('exemplo-formulario');

  formBuilder = new FormBuilder();

  formulario = this.formBuilder.group({
    nome: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
    idade: [null, [Validators.required, Validators.min(0), Validators.max(120)]]
  });

  salvar() {
    if (this.formulario.invalid) {
      alert('Formulário inválido');
      return;
    }

    alert('Formulário válido');
      
  }
}
