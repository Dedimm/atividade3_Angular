import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { IAluno } from '../interfaces/aluno';
import { LocalStorage } from '../services/local-storage';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlunoDetalhe } from './aluno-detalhe/aluno-detalhe';
import { ToastService } from '../services/toast-service';

@Component({
  selector: 'app-aluno',
  standalone: false,
  templateUrl: './aluno.html',
  styleUrl: './aluno.css',
})
export class Aluno implements OnInit {
  @ViewChild('template') template!: TemplateRef<any>;
  @ViewChild('templateExcluir') templateExcluir!: TemplateRef<any>;
  filtro: string = '';
  alunos: IAluno[] = [
    {
      ra: '123456',
      nome: 'João Silva',
      email: 'joao.silva@example.com',
      curso: 'Engenharia de Software',
      ativo: true
    },
    {
      ra: '333222',
      nome: 'Maria das Dores',
      email: 'maria.dasdores@example.com',
      curso: 'Análise e Desenvolvimento de Sistemas',
      ativo: true
    }
  ];
  alunosTabela: IAluno[] = this.alunos;

  constructor(private storage: LocalStorage,
    private modal: NgbModal,
    private toast: ToastService
  ) { }

  ngOnInit(): void {
    if (this.storage.getFiltroAluno()) {
      this.filtro = this.storage.getFiltroAluno() as string;
      this.filtrar();
    }
  }

  filtrar() {
    this.storage.setFiltroAluno(this.filtro);
    //filtrar os alunos com base no filtro
    this.alunosTabela = this.alunos.filter(aluno => aluno.nome.toLowerCase().includes(this.filtro.toLowerCase()));
  }
  adicionarAluno() {
    const modalRef = this.modal.open(AlunoDetalhe);
    modalRef.componentInstance.aluno = undefined;
    modalRef.closed.subscribe((result) => {
      debugger
      if (result) {
        this.toast.show({ template: this.template, classname: 'bg-success text-light', delay: 10000 });
      }
    });
  }
  editarAluno(aluno: IAluno) {
    const modalRef = this.modal.open(AlunoDetalhe);
    modalRef.componentInstance.aluno = aluno;
    modalRef.closed.subscribe((result) => {
      debugger
      if (result) {
        this.toast.show({ template: this.template, classname: 'bg-success text-light', delay: 10000 });
      }
    });
  }
  excluirAluno(ra: string) {
    this.toast.show({ template: this.templateExcluir, classname: 'bg-success text-light', delay: 10000 });

  }

}
