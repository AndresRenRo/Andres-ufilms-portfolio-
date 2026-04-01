"use client";
import { useState, useEffect, useRef } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&family=JetBrains+Mono:wght@400;500&display=swap');
:root{
  --bg:#0A0A0A;--bg2:#121214;--bg3:#1A1A1E;
  --border:#2A2A2E;
  --text:#EDEDED;--text2:#A0A0A5;--text3:#606068;
  --red:#E63946;--red-dim:#C5303C;--red-glow:rgba(230,57,70,0.08);
  --white:#F1FAEE;
}
*{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:'DM Sans',sans-serif;-webkit-font-smoothing:antialiased;overflow-x:hidden}
::selection{background:var(--red);color:var(--white)}

.nav{position:fixed;top:0;left:0;right:0;z-index:100;padding:16px 32px;display:flex;justify-content:space-between;align-items:center;background:rgba(10,10,10,0.92);backdrop-filter:blur(16px);border-bottom:1px solid transparent;transition:border-color 0.3s}
.nav.scrolled{border-bottom-color:var(--red)}
.nav-name{font-family:'Bebas Neue',sans-serif;font-size:20px;letter-spacing:0.04em;color:var(--red)}
.nav-right{display:flex;gap:20px;align-items:center}
.nav-link{font-size:13px;font-weight:500;color:var(--text2);text-decoration:none;transition:color 0.2s}
.nav-link:hover{color:var(--red)}
.nav-cta{font-family:'Bebas Neue',sans-serif;font-size:14px;letter-spacing:0.06em;color:var(--white);background:var(--red);padding:8px 24px;text-decoration:none;transition:all 0.2s}
.nav-cta:hover{filter:brightness(1.15);transform:translateY(-1px)}

.wrap{max-width:1100px;margin:0 auto;padding:0 32px}

/* HERO */
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:120px 0 80px}
.hero-for{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:500;color:var(--red);text-transform:uppercase;letter-spacing:0.15em;margin-bottom:24px;opacity:0;animation:fu 0.5s ease forwards 0.2s}
.hero-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(48px,9vw,110px);line-height:0.95;color:var(--white);margin-bottom:28px;letter-spacing:0.02em;opacity:0;animation:fu 0.6s ease forwards 0.3s}
.hero-title span{color:var(--red)}
.hero-sub{font-size:clamp(16px,2vw,19px);color:var(--text2);max-width:640px;line-height:1.7;margin-bottom:48px;opacity:0;animation:fu 0.6s ease forwards 0.45s}
.hero-tags{display:flex;flex-wrap:wrap;gap:10px;opacity:0;animation:fu 0.6s ease forwards 0.6s}
.htag{font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:500;padding:8px 16px;border:1px solid var(--border);color:var(--text3);text-transform:uppercase;letter-spacing:0.06em;transition:all 0.2s}
.htag:hover{border-color:var(--red);color:var(--red)}

.divider{height:1px;background:var(--border);margin:0}

/* SECTIONS */
.sec{padding:80px 0}
.sec-tag{font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:500;color:var(--red);text-transform:uppercase;letter-spacing:0.12em;margin-bottom:16px}
.sec-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(32px,5vw,52px);line-height:1.0;letter-spacing:0.02em;margin-bottom:16px;color:var(--white)}
.sec-desc{font-size:16px;color:var(--text2);max-width:560px;line-height:1.65;margin-bottom:48px}

/* WORK CARDS */
.works{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.work{border:1px solid var(--border);padding:28px;transition:all 0.3s;text-decoration:none;display:block;position:relative;overflow:hidden}
.work:hover{border-color:var(--red);background:var(--bg2)}
.work-type{font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:500;color:var(--red);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:12px}
.work-title{font-family:'Bebas Neue',sans-serif;font-size:24px;color:var(--white);letter-spacing:0.02em;margin-bottom:8px;line-height:1.1}
.work-desc{font-size:14px;color:var(--text2);line-height:1.6;margin-bottom:16px}
.work-link{font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--red);text-decoration:none;transition:opacity 0.2s}
.work-link:hover{opacity:0.7}
.work.featured{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center}
.work.featured .work-right{display:flex;flex-direction:column;gap:12px}
.work-stat{display:flex;gap:12px;align-items:baseline}
.work-stat-num{font-family:'Bebas Neue',sans-serif;font-size:36px;color:var(--red);line-height:1}
.work-stat-label{font-size:13px;color:var(--text3)}

/* SKILLS */
.skills{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px}
.skill{padding:24px;border:1px solid var(--border);transition:border-color 0.3s}
.skill:hover{border-color:var(--red)}
.skill-title{font-family:'Bebas Neue',sans-serif;font-size:20px;color:var(--red);margin-bottom:8px;letter-spacing:0.02em}
.skill-text{font-size:14px;color:var(--text2);line-height:1.6}

/* WHY */
.why-block{background:var(--red);color:var(--bg);padding:56px 48px;margin-top:24px}
.why-quote{font-family:'Bebas Neue',sans-serif;font-size:clamp(28px,5vw,48px);line-height:1.0;margin-bottom:20px;letter-spacing:0.02em}
.why-text{font-size:16px;line-height:1.7;max-width:560px;color:rgba(10,10,10,0.75)}
.why-text strong{color:var(--bg)}

/* CTA */
.cta-sec{padding:100px 0;text-align:center}
.cta-title{font-family:'Bebas Neue',sans-serif;font-size:clamp(36px,6vw,64px);line-height:1.0;margin-bottom:20px;color:var(--white);letter-spacing:0.02em}
.cta-title span{color:var(--red)}
.cta-sub{font-size:17px;color:var(--text2);margin-bottom:44px;line-height:1.6;max-width:480px;margin-left:auto;margin-right:auto}
.cta-btn{display:inline-block;font-family:'Bebas Neue',sans-serif;font-size:18px;letter-spacing:0.06em;color:var(--white);background:var(--red);padding:16px 48px;text-decoration:none;transition:all 0.25s}
.cta-btn:hover{filter:brightness(1.15);transform:translateY(-2px)}
.cta-note{font-size:12px;color:var(--text3);margin-top:16px}

.footer{padding:32px 0;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center}
.footer-text{font-size:12px;color:var(--text3)}
.footer-links{display:flex;gap:24px}
.footer-link{font-size:12px;color:var(--text2);text-decoration:none;transition:color 0.2s;font-weight:500}
.footer-link:hover{color:var(--red)}

@keyframes fu{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
.fi{opacity:0;transform:translateY(16px);transition:opacity 0.5s ease,transform 0.5s ease}
.fi.vis{opacity:1;transform:translateY(0)}

@media(max-width:768px){
  .works{grid-template-columns:1fr}
  .work.featured{grid-template-columns:1fr}
  .skills{grid-template-columns:1fr}
  .why-block{padding:36px 24px}
  .footer{flex-direction:column;gap:16px;text-align:center}
  .nav-right .nav-link{display:none}
}
`;

function FI({children,className=""}){const r=useRef(null);const[v,setV]=useState(false);useEffect(()=>{const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){setV(true);obs.unobserve(e.target)}},{threshold:0.1});if(r.current)obs.observe(r.current);return()=>obs.disconnect()},[]);return<div ref={r}className={`fi ${v?"vis":""} ${className}`}>{children}</div>}

const WORKS = [
  {
    type: "PROYECTO PROPIO · DEPORTES + ENTRETENIMIENTO",
    title: "Copa Libertadores: Guía completa de apuestas, cuotas y estrategias",
    desc: "Artículo largo para Stake.pe cubriendo el torneo más importante del fútbol sudamericano. Calendario, equipos, momentos históricos, mercados de apuestas, y estrategias. Narrativa deportiva con conocimiento táctico real.",
    link: "https://docs.google.com/document/d/1ubnX6L31E512QKLcivqKQ70IYYxnXCAbasn3JlzQtxE/edit",
    linkLabel: "Ver artículo →",
    featured: false,
  },
  {
    type: "DEPORTES DE COMBATE · UFC",
    title: "UFC Betting Sites: Guía completa para el mercado UK",
    desc: "Review exhaustivo de 10 plataformas de apuestas UFC para el mercado británico. Análisis de odds, métodos de pago, experiencia de usuario. Tono experto, estructura editorial para SEO.",
    link: "https://docs.google.com/document/d/1QzZMUnqSAjVmmzndFno-aLO74FwYAXvQW-C8XcTEJ2w/edit",
    linkLabel: "Ver artículo →",
    featured: false,
  },
  {
    type: "NARRATIVA DIGITAL · VOZ EDITORIAL",
    title: "The Internet Was Always Bad at Writing. Now It's Just More Obvious.",
    desc: "Artículo publicado en HackerNoon bajo mi nombre. Ensayo sobre IA, escritura, y la crisis del contenido digital. Voz propia, storytelling gonzo, pensamiento crítico.",
    link: "https://hackernoon.com/the-internet-was-always-bad-at-writing-now-its-just-more-obvious",
    linkLabel: "Leer en HackerNoon →",
    featured: false,
  },
  {
    type: "FINTECH · ADAPTACIÓN DE TONO",
    title: "Préstamos con garantía: qué son y cómo usarlos",
    desc: "Artículo para Oportun en español. Contenido financiero complejo traducido a lenguaje accesible para audiencia hispana. Demuestra adaptación de tono a marca corporativa.",
    link: "https://oportun.com/es/financial-education/prestamos-con-garantia-que-son-y-como-usarlos/",
    linkLabel: "Ver en Oportun →",
    featured: false,
  },
];

const SKILLS = [
  { title: "Deportes", text: "Fútbol sudamericano (Copa Libertadores, ligas LATAM), UFC/MMA, esports. Conozco el lenguaje, las rivalidades, y la emoción que mueve a las audiencias." },
  { title: "Entretenimiento Digital", text: "Consumo activo de streaming (Netflix, Prime, Disney+, Spotify). Entiendo formatos, narrativas de lanzamiento, y cómo las audiencias LATAM consumen contenido." },
  { title: "Narrativa & Storytelling", text: "País Lector es mi laboratorio de storytelling: 50K+ lectores mensuales conectados con literatura por emoción, no por obligación." },
  { title: "Gaming & iGaming", text: "1,500+ artículos en iGaming. Casino, deportes, poker, esports. Conozco el ecosistema desde adentro." },
  { title: "Audiencias LATAM", text: "Contenido publicado en 25+ medios de España y México. Sé que no es lo mismo escribir para CDMX que para Bogotá o Buenos Aires." },
  { title: "AI + Creatividad", text: "Uso herramientas de IA para investigar y escalar, nunca para reemplazar la voz. Publico un newsletter sobre esto: The Human Glitch Report." },
];

export default function Portfolio(){
  const[scrolled,setScrolled]=useState(false);
  useEffect(()=>{const fn=()=>setScrolled(window.scrollY>40);window.addEventListener("scroll",fn);return()=>window.removeEventListener("scroll",fn)},[]);

  return(
    <>
      <style dangerouslySetInnerHTML={{__html:css}}/>

      <nav className={`nav ${scrolled?"scrolled":""}`}>
        <span className="nav-name">Andrés Rendón</span>
        <div className="nav-right">
          <a href="#trabajo" className="nav-link">Trabajo</a>
          <a href="#perfil" className="nav-link">Perfil</a>
          <a href="mailto:arendon9128@gmail.com" className="nav-cta">Hablemos</a>
        </div>
      </nav>

      <div className="wrap">
        <section className="hero">
          <div className="hero-for">Aplicación → Redactor Creativo · UFilms</div>
          <h1 className="hero-title">Escribo para audiencias que <span>sienten</span> antes de <span>pensar.</span></h1>
          <p className="hero-sub">
            1,800+ artículos publicados. Deportes, gaming, entretenimiento, finanzas.
            Construí País Lector — una plataforma de literatura con 50K+ lectores mensuales — porque creo que las historias bien contadas
            cambian cómo la gente se relaciona con el contenido. Eso es lo que quiero hacer en UFilms.
          </p>
          <div className="hero-tags">
            <span className="htag">Fútbol & Deportes</span>
            <span className="htag">Gaming & iGaming</span>
            <span className="htag">Entretenimiento Digital</span>
            <span className="htag">Streaming</span>
            <span className="htag">Narrativa LATAM</span>
            <span className="htag">Bilingüe EN/ES</span>
          </div>
        </section>
      </div>

      <div className="wrap"><div className="divider"/></div>

      {/* PAÍS LECTOR FEATURED */}
      <div className="wrap">
        <section className="sec" id="trabajo">
          <FI>
            <div className="sec-tag">Proyecto Principal</div>
            <div className="work featured" style={{border:'1px solid var(--border)',padding:32,marginBottom:32}}>
              <div>
                <div className="work-type">PLATAFORMA EDITORIAL · FUNDADOR</div>
                <div className="work-title" style={{fontSize:32}}>País Lector</div>
                <div className="work-desc">
                  Plataforma de descubrimiento de literatura latinoamericana que fundé en 2019.
                  Curamos poesía, ficción y ensayo por emoción, momento cultural y autor.
                  43K seguidores en Instagram. Contenido programado alrededor del calendario cultural LATAM:
                  Día de Muertos, Feria del Libro, aniversarios literarios.
                </div>
                <div style={{display:'flex',gap:16,flexWrap:'wrap'}}>
                  <a href="https://paislector.com" className="work-link" target="_blank" rel="noopener">paislector.com →</a>
                  <a href="https://www.instagram.com/unpaislector/" className="work-link" target="_blank" rel="noopener">Instagram →</a>
                </div>
              </div>
              <div className="work-right">
                <div className="work-stat"><div className="work-stat-num">50K+</div><div className="work-stat-label">visitas mensuales orgánicas</div></div>
                <div className="work-stat"><div className="work-stat-num">43K</div><div className="work-stat-label">seguidores en Instagram</div></div>
                <div className="work-stat"><div className="work-stat-num">100+</div><div className="work-stat-label">autores LATAM curados</div></div>
                <div className="work-stat"><div className="work-stat-num">7</div><div className="work-stat-label">años de operación</div></div>
              </div>
            </div>
          </FI>

          <FI>
            <div className="sec-tag">Muestras de Trabajo</div>
            <div className="sec-title">Deportes, combate, narrativa, marca.</div>
            <div className="sec-desc">Cada pieza demuestra un registro diferente. Hago click con la audiencia porque adapto el tono al contexto, no al revés.</div>
          </FI>

          <FI>
            <div className="works">
              {WORKS.map((w,i)=>(
                <a key={i} href={w.link} className="work" target="_blank" rel="noopener">
                  <div className="work-type">{w.type}</div>
                  <div className="work-title">{w.title}</div>
                  <div className="work-desc">{w.desc}</div>
                  <span className="work-link">{w.linkLabel}</span>
                </a>
              ))}
            </div>
          </FI>
        </section>
      </div>

      <div className="wrap"><div className="divider"/></div>

      {/* VIDEO */}
      <div className="wrap">
        <section className="sec">
          <FI>
            <div className="sec-tag">Contenido Audiovisual</div>
            <div className="sec-title">También hago contenido en video.</div>
            <div className="sec-desc">Exploro formatos multimedia como parte de mi proceso creativo.</div>
          </FI>
          <FI>
            <div style={{position:'relative',paddingBottom:'56.25%',height:0,overflow:'hidden',border:'1px solid var(--border)'}}>
              <iframe
                src="https://www.youtube.com/embed/i9ECES3S3kA"
                style={{position:'absolute',top:0,left:0,width:'100%',height:'100%',border:'none'}}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title="Video de Andrés Rendón"
              />
            </div>
          </FI>
        </section>
      </div>

      <div className="wrap"><div className="divider"/></div>

      {/* SKILLS */}
      <div className="wrap" id="perfil">
        <section className="sec">
          <FI>
            <div className="sec-tag">Lo Que Traigo a la Mesa</div>
            <div className="sec-title">No soy un redactor genérico.</div>
            <div className="sec-desc">Sé de deportes, gaming, audiencias LATAM y narrativa digital. Esto es lo que UFilms obtiene.</div>
          </FI>
          <FI>
            <div className="skills">
              {SKILLS.map((s,i)=>(
                <div key={i} className="skill">
                  <div className="skill-title">{s.title}</div>
                  <div className="skill-text">{s.text}</div>
                </div>
              ))}
            </div>
          </FI>
        </section>
      </div>

      <div className="wrap"><div className="divider"/></div>

      {/* WHY */}
      <div className="wrap">
        <section className="sec">
          <FI><div className="sec-tag">Por Qué UFilms</div></FI>
          <FI>
            <div className="why-block">
              <p className="why-quote">Las mejores historias no se escriben. Se sienten primero y se escriben después.</p>
              <p className="why-text">
                He pasado 7 años construyendo audiencias alrededor de historias — en literatura, en deportes, en finanzas.
                Sé cómo hacer que una audiencia sienta algo antes de pedirle que haga algo.
                <br/><br/>
                <strong>UFilms crea contenido para marcas que viven en pantallas. Yo escribo para las personas que están del otro lado de esas pantallas.</strong>
                Eso es lo que quiero hacer aquí: conectar historias con personas que no sabían que las necesitaban.
              </p>
            </div>
          </FI>
        </section>
      </div>

      <div className="wrap"><div className="divider"/></div>

      {/* CTA */}
      <div className="wrap">
        <section className="cta-sec" id="contacto">
          <FI>
            <h2 className="cta-title">Listo para crear <span>historias que importen.</span></h2>
            <p className="cta-sub">Hablemos de cómo puedo aportar a los proyectos creativos de UFilms.</p>
            <a href="mailto:arendon9128@gmail.com" className="cta-btn">Escribir a Andrés</a>
            <div className="cta-note">Basado en Querétaro, México · Disponibilidad remota/híbrida inmediata</div>
          </FI>
        </section>
      </div>

      <div className="wrap">
        <footer className="footer">
          <span className="footer-text">© 2026 Andrés Rendón</span>
          <div className="footer-links">
            <a href="https://paislector.com" className="footer-link" target="_blank" rel="noopener">País Lector</a>
            <a href="https://www.instagram.com/unpaislector/" className="footer-link" target="_blank" rel="noopener">Instagram</a>
            <a href="https://www.linkedin.com/in/andresrendonromero/" className="footer-link" target="_blank" rel="noopener">LinkedIn</a>
            <a href="https://thehumanglitchreport.com" className="footer-link" target="_blank" rel="noopener">HGR</a>
          </div>
        </footer>
      </div>
    </>
  );
}
