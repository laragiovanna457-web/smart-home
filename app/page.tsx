
export default function Home() {
  return (
    <main className="pagina">

      <header className="topo">
        <div className="logo">
          <span>⌂</span> Casa Inteligente
        </div>
        <span className="identificacao">
          Projeto acadêmico
        </span>
      </header>

      <section className="apresentacao">
        <span className="etiqueta">
          AUTOMAÇÃO RESIDENCIAL COM ARDUINO
        </span>

        <h1>
          CASA <span>INTELIGENTE</span>
        </h1>

        <p>
          Tecnologia e inovação trabalhando juntas
          para transformar tarefas simples do cotidiano.
        </p>

        <a href="/painel" className="botao-painel-inicial">
  Acessar painel de controle →
        </a>
      </section>

      <section className="conteudo">

        <article className="bloco">
          <div className="titulo">
            <span>01</span>
            <h2>Sobre o projeto</h2>
          </div>

          <p>
            Nosso projeto consiste no desenvolvimento de
            um modelo de casa inteligente utilizando
            Arduino e sensores de proximidade. A proposta
            é demonstrar como a tecnologia pode ser
            aplicada na automação residencial, permitindo
            que algumas atividades aconteçam de maneira
            automática, sem a necessidade de comandos
            manuais.
          </p>
        </article>

        <article className="bloco">
          <div className="titulo">
            <span>02</span>
            <h2>Objetivo</h2>
          </div>

          <p>
            O principal objetivo é desenvolver um sistema
            capaz de identificar a aproximação de pessoas
            e executar ações automaticamente. Com isso,
            buscamos demonstrar o funcionamento da
            automação por meio da integração entre
            sensores, programação e componentes
            eletrônicos, utilizando o Arduino como
            controlador principal.
          </p>
        </article>

        <article className="bloco">
          <div className="titulo">
            <span>03</span>
            <h2>Como funciona?</h2>
          </div>

          <p>
            O funcionamento acontece por meio de sensores
            de proximidade, que identificam quando uma
            pessoa se aproxima de determinada área.
            Essas informações são enviadas ao Arduino,
            que processa os sinais recebidos e controla
            os dispositivos responsáveis pelas ações
            automáticas da casa.
          </p>
        </article>

        <div className="funcionalidades">

          <div className="funcao">
            <div className="icone">🚪</div>
            <h3>Porta automática</h3>
            <p>
              Quando uma pessoa se aproxima da entrada,
              o sensor detecta sua presença e envia
              um sinal ao Arduino. A placa aciona o
              mecanismo responsável pela abertura
              automática da porta.
            </p>
          </div>

          <div className="funcao">
            <div className="icone">💡</div>
            <h3>Iluminação automática</h3>
            <p>
              O sistema identifica a aproximação de
              uma pessoa e envia essa informação ao
              Arduino, que realiza o acionamento
              automático das luzes.
            </p>
          </div>

        </div>

        <article className="bloco">
          <div className="titulo">
            <span>04</span>
            <h2>Componentes utilizados</h2>
          </div>

          <p>
            Para a construção do projeto, utilizamos
            o Arduino, responsável pelo processamento
            das informações, sensores de proximidade,
            que identificam a presença de pessoas,
            além dos componentes eletrônicos necessários
            para controlar a porta e as luzes.
          </p>

          <div className="lista-componentes">
            <span>Arduino</span>
            <span>Sensores de proximidade</span>
            <span>Componentes eletrônicos</span>
            <span>Sistema de iluminação</span>
            <span>Mecanismo da porta</span>
          </div>
        </article>

        <article className="bloco">
          <div className="titulo">
            <span>05</span>
            <h2>Importância do projeto</h2>
          </div>

          <p>
            A automação residencial demonstra como
            a tecnologia pode facilitar atividades
            do dia a dia. Por meio deste projeto,
            podemos compreender melhor a utilização
            da eletrônica e da programação na criação
            de sistemas automatizados, desenvolvendo
            soluções que oferecem praticidade e
            inovação.
          </p>
        </article>

                <article className="bloco">
          <div className="titulo">
            <span>06</span>
            <h2>Relação com a Física</h2>
          </div>

          <p>
            Nosso projeto também está relacionado à Física,
            principalmente aos conceitos de energia, eletricidade
            e transformação de energia. Os sensores utilizam
            fenômenos físicos para identificar a aproximação
            de pessoas e enviar sinais elétricos ao Arduino.
            A placa processa essas informações e controla os
            dispositivos. Na iluminação, ocorre a transformação
            de energia elétrica em energia luminosa e térmica.
            Já no mecanismo da porta, a energia elétrica é
            transformada em movimento mecânico. Dessa forma,
            o projeto demonstra como os conceitos da Física
            estão presentes em tecnologias utilizadas no
            cotidiano.
          </p>
        </article>

        <section className="conclusao">
          <span>✦</span>
          <h2>Conclusão</h2>

          <p>
            Com este trabalho, buscamos mostrar que
            a tecnologia pode ser utilizada para
            transformar ambientes e facilitar tarefas
            cotidianas. Através do Arduino e dos
            sensores de proximidade, conseguimos
            demonstrar na prática alguns conceitos
            importantes da automação residencial.
          </p>
        </section>

      </section>

      <footer>
        <p>Casa Inteligente | Projeto de Automação com Arduino</p>
        <span>© 2026 - Todos os direitos reservados</span>      </footer>

    </main>
  );
}
