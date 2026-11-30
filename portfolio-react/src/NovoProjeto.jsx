import { useEffect, useState } from 'react';
import API from './api.js';

function NovoProjeto({ token, projetoEdicao, aoSalvar, cancelarEdicao }) {
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tecnologias, setTecnologias] = useState('');
  const [linkGithub, setLinkGithub] = useState('');
  const [ano, setAno] = useState(new Date().getFullYear());
  const [aviso, setAviso] = useState('');
  const [erro, setErro] = useState('');
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (projetoEdicao) {
      setNome(projetoEdicao.nome ?? '');
      setDescricao(projetoEdicao.descricao ?? '');
      setTecnologias(projetoEdicao.tecnologias ?? '');
      setLinkGithub(projetoEdicao.link_github ?? '');
      setAno(projetoEdicao.ano ?? new Date().getFullYear());
    } else {
      limparFormulario();
    }
  }, [projetoEdicao]);

  function limparFormulario() {
    setNome('');
    setDescricao('');
    setTecnologias('');
    setLinkGithub('');
    setAno(new Date().getFullYear());
  }

  async function salvar(e) {
    e.preventDefault();
    setAviso('');
    setErro('');

    if (nome.trim().length < 3) {
      setErro('O nome deve ter pelo menos 3 caracteres.');
      return;
    }

    if (!Number.isInteger(Number(ano)) || Number(ano) < 1900) {
      setErro('Informe um ano válido, a partir de 1900.');
      return;
    }

    setSalvando(true);

    try {
      const editando = projetoEdicao !== null && projetoEdicao !== undefined;

      const resposta = await fetch(
        editando
          ? API + '/api/projetos/' + projetoEdicao.id
          : API + '/api/projetos',
        {
          method: editando ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + token,
          },
          body: JSON.stringify({
            nome: nome.trim(),
            descricao,
            tecnologias,
            link_github: linkGithub,
            ano: Number(ano),
          }),
        }
      );

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.erro || 'Não foi possível salvar o projeto.');
      }

      setAviso(
        editando
          ? 'Projeto atualizado com sucesso.'
          : 'Projeto ' + dados.id + ' cadastrado.'
      );

      limparFormulario();

      if (aoSalvar) {
        await aoSalvar();
      }

      if (cancelarEdicao) {
        cancelarEdicao();
      }
    } catch (falha) {
      setErro('Não deu para salvar: ' + falha.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <form onSubmit={salvar}>
      <h3>
        {projetoEdicao ? 'Editar projeto' : 'Novo projeto'}
      </h3>

      <label>
        Nome
        <input
          name="nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          minLength={3}
          required
        />
      </label>

      <label>
        Descrição
        <textarea
          name="descricao"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
      </label>

      <label>
        Tecnologias
        <input
          name="tecnologias"
          value={tecnologias}
          onChange={(e) => setTecnologias(e.target.value)}
        />
      </label>

      <label>
        Link do GitHub
        <input
          name="link_github"
          type="url"
          value={linkGithub}
          onChange={(e) => setLinkGithub(e.target.value)}
        />
      </label>

      <label>
        Ano
        <input
          name="ano"
          type="number"
          min="1900"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          required
        />
      </label>

      <button type="submit" disabled={salvando}>
        {salvando ? 'Salvando...' : projetoEdicao ? 'Atualizar' : 'Salvar'}
      </button>

      {projetoEdicao && (
        <button type="button" onClick={cancelarEdicao}>
          Cancelar edição
        </button>
      )}

      {aviso && <p className="aviso">{aviso}</p>}
      {erro && <p className="erro">{erro}</p>}
    </form>
  );
}

export default NovoProjeto;
