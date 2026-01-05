import './App.css'
import Navbar from './component/Navbar';

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        
        <div className="header">
          <h1>O Cursor Piscando: A Guerra Invisível por Trás do Ataque à Venezuela</h1>
        </div>

        <div className="menu">
          <h3>Referências</h3>
          <div className="link-item">
            <a href="https://en.wikipedia.org/wiki/2026UnitedStatesstrikesinVenezuela" target="_blank" rel="noopener noreferrer">
              Wikipedia – 2026 United States strikes in Venezuela
            </a>
            <p className="link-desc">Detalhes da operação militar, captura de Maduro e forças envolvidas.</p>
          </div>
          
          <div className="link-item">
            <a href="https://www.dw.com/pt-br/estados-unidos-atacam-venezuela-e-capturam-maduro/live-74761148" target="_blank" rel="noopener noreferrer">
              DW Brasil – EUA atacam Venezuela e capturam Maduro
            </a>
            <p className="link-desc">Cobertura jornalística do ataque e reações internacionais.</p>
          </div>
          
          <div className="link-item">
            <a href="https://www.infomoney.com.br/mundo/entenda-a-invasao-dos-eua-na-venezuela-e-a-captura-de-nicolas-maduro-em-7-pontos/" target="_blank" rel="noopener noreferrer">
              InfoMoney – Invasão dos EUA na Venezuela em 7 pontos
            </a>
            <p className="link-desc">Análise geopolítica e econômica da intervenção.</p>
          </div>
          
          <div className="link-item">
            <a href="https://www.conjur.com.br/2026-jan-03/hegemonia-regional-dos-eua-e-objetivo-central-do-ataque-a-venezuela-dizem-analistas/?print=1" target="_blank" rel="noopener noreferrer">
              Consultor Jurídico – Hegemonia regional é prioridade dos EUA
            </a>
            <p className="link-desc">Especialistas explicam que o ataque visa manter a influência geopolítica na América Latina.</p>
          </div>
          
          <div className="link-item">
            <a href="https://cbn.globo.com/mundo/noticia/2025/12/18/bloqueio-de-petroleiros-na-venezuela-podem-gerar-perdas-de-r-44-bilhoes-para-o-pais.ghtml" target="_blank" rel="noopener noreferrer">
              CBN – Bloqueio de petroleiros e venda em criptomoedas
            </a>
            <p className="link-desc">Mostra como a Venezuela vinha vendendo petróleo fora do sistema do dólar.</p>
          </div>
        </div>
        
        <div className="content">
          <section className="intro">
            <h3>Introdução</h3>
            <p>
              Em 3 de janeiro de 2026, os Estados Unidos intervieram militarmente na Venezuela. 
              O discurso oficial fala em "libertação do povo" e "restauração da democracia". 
              Mas por trás da retórica diplomática, há sinais de um movimento geopolítico mais profundo — 
              um possível reset da ordem mundial.
            </p>
          </section>
          
          <section className="whats-at-stake">
            <h3>O que está em jogo?</h3>
            
            <div className="point">
              <h4>O petróleo como símbolo:</h4>
              <p>
                A Venezuela possui as maiores reservas de petróleo do mundo. 
                Nos últimos meses, o governo Maduro vinha negociando a venda de petróleo 
                fora do sistema do dólar — um movimento que ameaça diretamente a hegemonia 
                econômica dos EUA.
              </p>
            </div>
            
            <div className="point">
              <h4>O dólar como arma:</h4>
              <p>
                Desde os anos 1970, o comércio global de petróleo em dólar sustenta o poder 
                financeiro dos EUA. Permitir que a Venezuela escape desse sistema abriria 
                precedentes perigosos para a manutenção da influência americana.
              </p>
            </div>
            
            <div className="point">
              <h4>A hora certa para intervir:</h4>
              <p>
                Com Trump de volta ao poder, a Rússia ocupada na Ucrânia e a China focada 
                em Taiwan, os EUA encontraram uma janela estratégica para agir com força 
                e pouca resistência internacional.
              </p>
            </div>
          </section>
          
          <section className="diplomacy-mask">
            <h3>A máscara da diplomacia</h3>
            
            <div className="quote-block">
              <blockquote>
                "Salvar o povo venezuelano."<br/>
                "Restaurar a democracia."<br/>
                "Combater o narcotráfico."
              </blockquote>
            </div>
            
            <p>
              Essas frases ecoam justificativas usadas em outras intervenções — do Iraque à Líbia. 
              Mas o que se vê, na prática, é a substituição de um regime por outro mais alinhado 
              aos interesses de Washington. E, como já se especula, um novo líder "cooperativo" 
              pode assumir o poder — alguém disposto a vender o petróleo em dólar e abrir o país 
              para o capital estrangeiro.
            </p>
          </section>
          
          <section className="conclusion">
            <h3>Conclusão</h3>
            <p>
              O ataque à Venezuela pode ser o primeiro dominó de uma nova coreografia global. 
              Uma guerra invisível — por símbolos, narrativas e controle de sentido.<br/><br/>
              A pergunta que fica é: quem está escrevendo o novo script do mundo?<br/>
              E mais importante: quem está prestando atenção no cursor piscando?
            </p>
          </section>
        </div>
        
        <div className="foto">
          <h3>Espaço para Divulgação</h3>
          <div className="ad-space">
            <div className="ad-placeholder">
              <span>Anúncio 300x250</span>
            </div>
            <div className="ad-placeholder">
              <span>Anúncio 300x600</span>
            </div>
          </div>
        </div>
        
        <div className="footer">
          
        </div>
      
      </div>
    </>
  )
}

export default App