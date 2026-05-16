import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { IAluno } from '../../interfaces/aluno';

@Component({
  selector: 'app-aluno-detalhe',
  standalone: false,
  templateUrl: './aluno-detalhe.html',
  styleUrl: './aluno-detalhe.css',
})
export class AlunoDetalhe implements OnInit {
  formAluno: FormGroup;
  @Input() aluno: IAluno | undefined;
  constructor(
    public activeModal: NgbActiveModal
  ) {
    this.formAluno = new FormGroup({
      ra: new FormControl(null, [Validators.required, Validators.maxLength(10)]),
      nome: new FormControl(null, Validators.required),
      email: new FormControl(null, Validators.required),
      curso: new FormControl(null, Validators.required),
      ativo: new FormControl(true, Validators.required)
    });

  }
  ngOnInit(): void {
    if (this.aluno) {
      this.formAluno.setValue(this.aluno);
    }
  }

  onSubmit() {
    this.activeModal.close(true);
  }
}
