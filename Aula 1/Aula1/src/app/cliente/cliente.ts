import { Component } from '@angular/core';
import { ICliente } from '../interfaces/cliente';

@Component({
  selector: 'app-cliente',
  standalone: false,
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class Cliente {
  mostrarTabela: boolean = true;
  clientes: ICliente[] = [
    { id: 1, nome: 'João', email: 'joao@teste', cidade: 'São Paulo' },
    { id: 2, nome: 'Maria', email: 'maria@teste', cidade: 'Sorocaba' },
    { id: 3, nome: 'Pedro', email: 'pedro@teste', cidade: 'Campinas' },
  ];
  clienteSelecionado: ICliente | null = null;

  selecionarCliente(cliente: ICliente) {
    this.clienteSelecionado = cliente;
  }
  limparCliente() {
    this.clienteSelecionado = null;
  }
}
