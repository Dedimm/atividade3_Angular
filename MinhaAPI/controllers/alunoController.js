const AlunoModel = require('../models/aluno'); // ← estava faltando esta linha

// GET /alunos
exports.obterTodos = async (req, res) => {
    try {
        const alunos = await AlunoModel.find();
        return res.json(alunos);
    } catch (error) {
        return res.status(500).json({ error: 'Erro ao buscar alunos' });
    }
}

// GET /alunos/:ra
exports.obterPorRA = async (req, res) => {
    try {
        const aluno = await AlunoModel.findOne({ ra: req.params.ra });
        if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
        return res.json(aluno);
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao buscar aluno' });
    }
}

// GET /alunos/:ra/disciplinas
exports.obterDisciplinas = async (req, res) => {
    try {
        const aluno = await AlunoModel.findOne({ ra: req.params.ra });
        if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
        return res.json(aluno.disciplinas);
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao buscar disciplinas' });
    }
}

// PUT /alunos/:ra
exports.atualizar = async (req, res) => {
    try {
        const aluno = await AlunoModel.findOneAndUpdate(
            { ra: req.params.ra },
            req.body,
            { new: true, runValidators: true }
        );
        if (!aluno) return res.status(404).json({ error: 'Aluno não encontrado' });
        return res.json(aluno);
    } catch (error) {
        return res.status(400).json({ error: 'Erro ao atualizar aluno' });
    }
}