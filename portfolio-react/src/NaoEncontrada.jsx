import { Link } from 'react-router-dom';

function NaoEncontrada() {
  return (
    <section>
      <h1>404</h1>
      <h2>Página não encontrada</h2>
      <p>O endereço que você tentou acessar não existe.</p>
      <Link to="/">Voltar para o início</Link>
    </section>
  );
}

export default NaoEncontrada;
