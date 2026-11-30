
function Sobre() {
  return (
    <section
      style={{
        maxWidth: '950px',
        margin: '60px auto',
        padding: '40px',
        borderRadius: '24px',
        background: '#171717',
        color: '#fff',
        border: '1px solid #333',
      }}
    >
      <span style={{ color: '#38bdf8', fontWeight: 'bold' }}>
        UM POUCO SOBRE MIM
      </span>

      <h2 style={{ fontSize: '2.5rem', margin: '15px 0' }}>
        Olá, eu sou <span style={{ color: '#38bdf8' }}>Kelvin.</span>
      </h2>

      <h3>Estudante de Tecnologia e futuro Técnico em Informática.</h3>

      <p style={{ lineHeight: 1.8 }}>
        Tenho 17 anos e estou concluindo minha formação como
        <strong> Técnico em Informática pelo IFPR</strong>, junto ao ensino
        médio técnico.
      </p>

      <p style={{ lineHeight: 1.8 }}>
        Recentemente me mudei para Ponta Grossa e estou vivendo uma nova etapa,
        conhecendo pessoas, explorando oportunidades e buscando ampliar meus
        conhecimentos.
      </p>

      <p style={{ lineHeight: 1.8 }}>
        Tenho interesse pela área de tecnologia e inovação e quero transformar
        o que venho aprendendo em projetos e experiências que contribuam para
        minha evolução profissional.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {['Informática', 'IFPR', 'Tecnologia', 'Inovação'].map((item) => (
          <span
            key={item}
            style={{
              padding: '9px 16px',
              borderRadius: '30px',
              background: '#123044',
              color: '#38bdf8',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Sobre;
