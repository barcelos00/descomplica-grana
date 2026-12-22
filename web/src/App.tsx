import { useState, type FormEvent } from 'react';
import { founders, investments, profiles } from './data';

const PROFILE_FORM_URL = 'https://forms.gle/WXDDjsmVxBEagRrv9';

function Arrow({ direction = 'right' }: { direction?: 'left' | 'right' }) {
  return (
    <svg
      aria-hidden="true"
      className={direction === 'left' ? 'rotate-180' : undefined}
      fill="none"
      height="18"
      viewBox="0 0 24 24"
      width="18"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function Brand({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      aria-label="Descomplica Grana — início"
      className={`brand ${inverse ? 'brand-inverse' : ''}`}
      href="#inicio"
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="32"
        viewBox="0 0 34 34"
        width="32"
      >
        <path
          d="M5 15h6v15H5zM14 9h6v21h-6zM23 18h6v12h-6z"
          fill="currentColor"
        />
        <path
          d="m5 9 10-5 5 3"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </svg>
      <span className="brand-wordmark">
        <strong>DESCOMPLICA</strong>
        <span>GRANA</span>
      </span>
    </a>
  );
}

function App() {
  const [activeInvestment, setActiveInvestment] = useState(2);
  const [activeFounder, setActiveFounder] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const moveInvestment = (direction: number) => {
    setActiveInvestment(
      (current) =>
        (current + direction + investments.length) % investments.length,
    );
  };

  const handleLeadSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormMessage('Protótipo: o formulário ainda não está conectado.');
  };

  const founder = founders[activeFounder];

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span />
            <span />
          </button>
          <nav
            aria-label="Navegação principal"
            className={menuOpen ? 'nav-open' : ''}
          >
            <a href="#investimentos" onClick={() => setMenuOpen(false)}>
              Investimentos
            </a>
            <a href="#perfil" onClick={() => setMenuOpen(false)}>
              Seu perfil
            </a>
            <a href="#quem-somos" onClick={() => setMenuOpen(false)}>
              Quem somos
            </a>
            <a
              className="nav-cta"
              href="#formulario"
              onClick={() => setMenuOpen(false)}
            >
              Começar agora <Arrow />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section
          aria-labelledby="hero-title"
          className="hero section-wrap"
          id="inicio"
        >
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light">
              <span /> Investimentos com clareza
            </p>
            <h1 id="hero-title">
              Seu dinheiro conectado ao <span>futuro que você quer.</span>
            </h1>
            <p className="hero-description">
              A Descomplica Grana apresenta os principais caminhos de
              investimento de forma simples, para você entender, comparar e
              começar com segurança.
            </p>
            <div className="hero-note">
              <span aria-hidden="true" className="avatar-stack">
                <i>PH</i>
                <i>L</i>
                <i>DG</i>
              </span>
              <span>Decisões conscientes começam com informação.</span>
            </div>
            <div aria-hidden="true" className="hero-rings" />
          </div>
          <form
            className="lead-form"
            id="formulario"
            onSubmit={handleLeadSubmit}
          >
            <p className="eyebrow">Comece por aqui</p>
            <h2>Comece sua jornada</h2>
            <p className="form-intro">
              Preencha seus dados e converse com nosso time.
            </p>
            <label>
              Nome completo
              <input
                autoComplete="name"
                name="name"
                placeholder="Seu nome"
                required
              />
            </label>
            <div className="form-row">
              <label>
                E-mail
                <input
                  autoComplete="email"
                  name="email"
                  placeholder="voce@email.com"
                  required
                  type="email"
                />
              </label>
              <label>
                WhatsApp
                <input
                  autoComplete="tel"
                  name="phone"
                  placeholder="(61) 90000-0000"
                  type="tel"
                />
              </label>
            </div>
            <button className="button button-primary form-submit" type="submit">
              Quero começar <Arrow />
            </button>
            <p aria-live="polite" className="form-message">
              {formMessage ||
                'Seus dados ficam seguros com a Descomplica Grana.'}
            </p>
          </form>
        </section>

        <section
          aria-labelledby="investments-title"
          className="investments section-wrap"
          id="investimentos"
        >
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Onde atuamos
            </p>
            <h2 id="investments-title">Tipos de investimento</h2>
            <p>
              Conheça as possibilidades antes de escolher o caminho que combina
              com seus objetivos.
            </p>
          </div>
          <div aria-roledescription="carrossel" className="investment-carousel">
            <div className="investment-track">
              {investments.map((item, index) => {
                const offset =
                  ((index - activeInvestment + investments.length + 2) %
                    investments.length) -
                  2;
                const active = offset === 0;
                return (
                  <article
                    aria-label={`${item.name}${active ? ', selecionado' : ''}`}
                    aria-current={active ? 'true' : undefined}
                    className={`investment-card ${active ? 'investment-card-active' : ''}`}
                    key={item.short}
                    style={{
                      left: `calc(50% + ${offset * 18}%)`,
                      transform: `translate(-50%, -50%) scale(${active ? 1 : Math.abs(offset) === 1 ? 0.9 : 0.82})`,
                    }}
                  >
                    <span className="card-number">{item.short}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <div className="card-highlight">
                      <strong>{item.highlight}</strong>
                      <span>{item.detail}</span>
                    </div>
                    <a href="#perfil">
                      Saiba mais <Arrow />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
          <div
            aria-label="Controles do carrossel de investimentos"
            className="carousel-controls"
          >
            <button
              aria-label="Investimento anterior"
              className="round-button"
              onClick={() => moveInvestment(-1)}
              type="button"
            >
              <Arrow direction="left" />
            </button>
            <div className="carousel-dots">
              {investments.map((item, index) => (
                <button
                  aria-label={`Mostrar ${item.name}`}
                  aria-pressed={index === activeInvestment}
                  className={index === activeInvestment ? 'dot-active' : ''}
                  key={item.short}
                  onClick={() => setActiveInvestment(index)}
                  type="button"
                />
              ))}
            </div>
            <button
              aria-label="Próximo investimento"
              className="round-button"
              onClick={() => moveInvestment(1)}
              type="button"
            >
              <Arrow />
            </button>
          </div>
        </section>

        <section
          aria-labelledby="profile-title"
          className="profile-section"
          id="perfil"
        >
          <div className="section-wrap profile-inner">
            <div className="section-heading">
              <p className="eyebrow">
                <span /> Perfil
              </p>
              <h2 id="profile-title">Que tipo de investidor é você?</h2>
              <p>
                Não existe um perfil melhor que outro. Existe o que respeita seu
                momento, seus planos e sua tolerância a riscos.
              </p>
            </div>
            <div className="profile-grid">
              {profiles.map((profile) => (
                <article className="profile-card" key={profile.number}>
                  <span className="profile-number">{profile.number}</span>
                  <h3>{profile.name}</h3>
                  <p>{profile.description}</p>
                  <span className="profile-focus">{profile.focus}</span>
                </article>
              ))}
            </div>
            <div className="profile-action">
              <p>Quer entender qual desses perfis mais combina com você?</p>
              <a
                className="button button-primary"
                href={PROFILE_FORM_URL}
                rel="noopener noreferrer"
                target="_blank"
              >
                Descobrir meu perfil <Arrow />
              </a>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="team-title"
          className="team-section section-wrap"
          id="quem-somos"
        >
          <div className="section-heading">
            <p className="eyebrow">
              <span /> Quem somos
            </p>
            <h2 id="team-title">Os idealizadores</h2>
            <p>
              PH e Luiz compartilham um propósito: tornar o universo dos
              investimentos mais próximo.
            </p>
          </div>
          <div className="founder-card">
            <div
              aria-label={`Identificação de ${founder.name}`}
              className="founder-art"
            >
              <div className="founder-rings">
                <span>{founder.initials}</span>
              </div>
              <p>
                Descomplica Grana · {String(activeFounder + 1).padStart(2, '0')}
              </p>
            </div>
            <div className="founder-copy">
              <span className="founder-role">{founder.role}</span>
              <h3>{founder.name}</h3>
              <p>{founder.description}</p>
              <blockquote>
                Nosso propósito é ajudar você a tomar decisões financeiras com
                mais clareza e confiança.
              </blockquote>
              <div
                aria-label="Controles do carrossel de idealizadores"
                className="founder-controls"
              >
                <button
                  aria-label="Idealizador anterior"
                  className="round-button"
                  onClick={() =>
                    setActiveFounder(
                      (current) =>
                        (current + founders.length - 1) % founders.length,
                    )
                  }
                  type="button"
                >
                  <Arrow direction="left" />
                </button>
                <div className="carousel-dots">
                  {founders.map((person, index) => (
                    <button
                      aria-label={`Mostrar ${person.name}`}
                      aria-pressed={index === activeFounder}
                      className={index === activeFounder ? 'dot-active' : ''}
                      key={person.name}
                      onClick={() => setActiveFounder(index)}
                      type="button"
                    />
                  ))}
                </div>
                <button
                  aria-label="Próximo idealizador"
                  className="round-button"
                  onClick={() =>
                    setActiveFounder(
                      (current) => (current + 1) % founders.length,
                    )
                  }
                  type="button"
                >
                  <Arrow />
                </button>
                <a
                  className="contact-link"
                  href="mailto:contato@descomplicagrana.com.br"
                >
                  Fale com a equipe <Arrow />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="closing-cta">
          <p className="eyebrow eyebrow-light">
            <span /> Seu próximo passo
          </p>
          <h2>O futuro começa com uma escolha bem informada.</h2>
          <p>
            Converse com a Descomplica Grana e descubra caminhos possíveis para
            seus objetivos.
          </p>
          <a className="button button-primary" href="#formulario">
            Começar agora <Arrow />
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <Brand inverse />
          <div>
            <h2>Navegue</h2>
            <a href="#investimentos">Investimentos</a>
            <a href="#perfil">Seu perfil</a>
            <a href="#quem-somos">Quem somos</a>
          </div>
          <div>
            <h2>Fale com a Descomplica Grana</h2>
            <a href="mailto:contato@descomplicagrana.com.br">
              contato@descomplicagrana.com.br
            </a>
            <span>Brasília, DF</span>
          </div>
        </div>
        <div className="footer-legal">
          <span>© 2026 Descomplica Grana</span>
          <span>
            Conteúdo educacional. Não constitui recomendação de investimento.
          </span>
        </div>
      </footer>
    </>
  );
}

export default App;
