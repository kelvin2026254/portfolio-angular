
const express = require('express');
const cors = require('cors');
const pool = require('./db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORTA = 3000;
const SEGREDO = process.env.JWT_SECRET;

if (!SEGREDO) {
    throw new Error('A variável JWT_SECRET não foi configurada.');
}

app.use(cors());
app.use(express.json());

function autenticar(req, res, next) {
    const cabecalho = req.headers.authorization;

    if (!cabecalho) {
        return res.status(401).json({ erro: 'Token ausente' });
    }

    const token = cabecalho.split(' ')[1];

    try {
        req.usuario = jwt.verify(token, SEGREDO);
        next();
    } catch (erro) {
        return res.status(401).json({
            erro: 'Token inválido ou expirado'
        });
    }
}

// LISTAR PROJETOS
app.get('/api/projetos', async (req, res) => {
    try {
        const [projetos] = await pool.query(`
            SELECT id, nome, descricao, tecnologias, link_github, ano
            FROM projetos
            ORDER BY id DESC
        `);

        res.json(projetos);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Falha ao listar projetos.' });
    }
});

// BUSCAR PROJETO POR ID
app.get('/api/projetos/:id', async (req, res) => {
    try {
        const [projetos] = await pool.query(
            `SELECT id, nome, descricao, tecnologias, link_github, ano
             FROM projetos
             WHERE id = ?`,
            [req.params.id]
        );

        if (projetos.length === 0) {
            return res.status(404).json({ erro: 'Projeto não encontrado.' });
        }

        res.json(projetos[0]);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Falha ao buscar projeto.' });
    }
});

// CADASTRAR PROJETO
app.post('/api/projetos', autenticar, async (req, res) => {
    try {
        const { nome, descricao, tecnologias, link_github, ano } = req.body;

        if (!nome || !descricao) {
            return res.status(400).json({
                erro: 'Informe o nome e a descrição do projeto.'
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO projetos
             (nome, descricao, tecnologias, link_github, ano)
             VALUES (?, ?, ?, ?, ?)`,
            [nome, descricao, tecnologias, link_github, ano]
        );

        res.status(201).json({ id: resultado.insertId });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Falha ao criar projeto.' });
    }
});

// ATUALIZAR PROJETO
app.put('/api/projetos/:id', autenticar, async (req, res) => {
    try {
        const { nome, descricao, tecnologias, link_github, ano } = req.body;

        if (!nome || !descricao) {
            return res.status(400).json({
                erro: 'Informe o nome e a descrição do projeto.'
            });
        }

        const [resultado] = await pool.query(
            `UPDATE projetos
             SET nome = ?, descricao = ?, tecnologias = ?,
                 link_github = ?, ano = ?
             WHERE id = ?`,
            [nome, descricao, tecnologias, link_github, ano, req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Projeto não encontrado.' });
        }

        res.json({ mensagem: 'Projeto atualizado com sucesso.' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Falha ao atualizar projeto.' });
    }
});

// EXCLUIR PROJETO
app.delete('/api/projetos/:id', autenticar, async (req, res) => {
    try {
        const [resultado] = await pool.query(
            'DELETE FROM projetos WHERE id = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Projeto não encontrado.' });
        }

        res.status(204).end();
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Falha ao excluir projeto.' });
    }
});

// LISTAR TECNOLOGIAS
app.get('/api/tecnologias', async (req, res) => {
    try {
        const [tecnologias] = await pool.query(`
            SELECT id, nome, categoria, descricao, ano_criacao
            FROM tecnologias
            ORDER BY id DESC
        `);

        res.json(tecnologias);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Falha ao listar tecnologias.' });
    }
});

// LOGIN
app.post('/api/login', async (req, res) => {
    try {
        const dados = req.body;

        if (
            typeof dados?.email !== 'string' ||
            typeof dados?.senha !== 'string' ||
            !dados.email ||
            !dados.senha
        ) {
            return res.status(400).json({
                erro: 'Informe email e senha.'
            });
        }

        const [usuarios] = await pool.query(
            'SELECT id, email, senha_hash FROM usuarios WHERE email = ?',
            [dados.email]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({
                erro: 'Email ou senha inválidos.'
            });
        }

        const usuario = usuarios[0];

        const senhaCorreta = await bcrypt.compare(
            dados.senha,
            usuario.senha_hash
        );

        if (!senhaCorreta) {
            return res.status(401).json({
                erro: 'Email ou senha inválidos.'
            });
        }

        const token = jwt.sign(
            { id: usuario.id, email: usuario.email },
            SEGREDO,
            { expiresIn: '1d' }
        );

        res.json({
            mensagem: 'Login realizado com sucesso.',
            token,
            usuario: {
                id: usuario.id,
                email: usuario.email
            }
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Falha ao realizar login.' });
    }
});

app.listen(PORTA, '0.0.0.0', () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});
