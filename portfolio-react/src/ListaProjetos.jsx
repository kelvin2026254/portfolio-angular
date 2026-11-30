import { useEffect, useState } from 'react';
import API from './api.js';

function ListaProjetos({ token, aoEditar }) {
  const [projetos, setProjetos] = useState([]);
  const [erro, setErro] = useState('');

  async function carregarProjetos() {
    try {
      const resposta = await fetch(API + '/api/projetos');

      if (!resposta.ok) {
        throw new Error('Erro ao buscar projetos.');
      }

      const dados = await resposta.json();
      setProjetos(dados);
      setErro('');
    } catch (falha) {
      setErro('Não foi possível carregar os projetos.');
      console.error(falha);
    }
  }

  useEffect(() => {
    carregarProjetos();
  }, []);

  async function excluir(id) {
    if (!window.confirm('Deseja realmente excluir este projeto?')) {
      return;
    }

    try {
      const resposta = await fetch(API + '/api/projetos/' + id, {
        method: 'DELETE',
        headers: {
          Authorization: 'Bearer ' + token,
        },
      });

      if (!resposta.ok) {
        throw new Error('Erro ao excluir projeto.');
      }

      await carregarProjetos();
    } catch (falha) {
      setErro('Não foi possível excluir o projeto.');
      console.error(falha);
    }
  }

  return (
    <section>
      <h3>Projetos cadastrados</h3>

      {erro && <p className="erro">{erro}</p>}

      {projetos.length === 0 && !erro && (
        <p>Nenhum projeto cadastrado.</p>
      )}

      <div className="cards">
        {projetos.map((projeto) => (
          <article className="card" key={projeto.id}>
            <h3>{projeto.nome}</h3>
            <p>{projeto.descricao}</p>
            <p>Tecnologias: {projeto.tecnologias}</p>
            <p>Ano: {projeto.ano}</p>

            {projeto.link_github && (
              <a href={projeto.link_github} target="_blank" rel="noreferrer">
                Ver no GitHub
              </a>
            )}

            <button onClick={() => aoEditar(projeto)}>
              Editar
            </button>

            <button onClick={() => excluir(projeto.id)}>
              Excluir
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ListaProjetos;
