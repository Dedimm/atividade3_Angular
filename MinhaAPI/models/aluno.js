const mongoose = require('mongoose');

const Aluno = mongoose.model('Aluno', {
    ra: String,
    nome: String,
    disciplinas: [
        {
            _id: false, 
            codigo: String,
            nome: String,
            professor: String
        }
    ]
}, "alunos"); 

module.exports = Aluno;