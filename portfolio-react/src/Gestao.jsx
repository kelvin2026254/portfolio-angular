import { useState } from 'react';
import API from './api.js';
import NovoProjeto from './NovoProjeto.jsx';
import ListaProjetos from './ListaProjetos.jsx';

function Gestao() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token') ?? '');
  const [erro, setErro] = useState('');
  const [projetoEdicao, setProjetoEdicao] = useState(null);
  const [atualizacao, setAtualizacao] = useState(0);

  function entrar(e) {
    e.preventDefault();
    setErro('');

    fetch(API + '/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha }),
    })
      .then(async (resposta) => {
        const dados = await resposta.json();
        if (!resposta.ok) throw new Error(dados.erro || 'Falha no login.');

        localStorage.setItem('token', dados.token);
        setToken(dados.token);
      })
      .catch((falha) => {
        setErro('Não deu para entrar: ' + falha.message);
      });
  }

  function sair() {
    localStorage.removeItem('token');
    setToken('');
    setProjetoEdicao(null);
  }

  function aoSalvar() {
    setProjetoEdicao(null);
    setAtualizacao((valor) => valor + 1);
  }

  function cancelarEdicao() {
    setProjetoEdicao(null);
  }

  if (!token) {
    return (
      <section className="gestao">
        <h2>Gestão</h2>

        <form onSubmit={entrar}>
          <label>
            E-mail
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
          </label>

          <button type="submit">Entrar</button>
        </form>

        {erro && <p className="erro">{erro}</p>}
      </section>
    );
  }

  return (
    <section className="gestao">
      <h2>Gestão</h2>

      <NovoProjeto
        token={token}
        projetoEdicao={projetoEdicao}
        aoSalvar={aoSalvar}
        cancelarEdicao={cancelarEdicao}
      />

      <ListaProjetos
        token={token}
        aoEditar={setProjetoEdicao}
        atualizacao={atualizacao}
      />

      <button onClick={sair}>Sair</button>
    </section>
  );
}

export default Gestao;
