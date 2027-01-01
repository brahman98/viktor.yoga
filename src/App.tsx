import { useState } from 'react'
import portrait from './viktor-anime.png'
import './App.css'

const roles = ['Йог', 'Спортсмен', 'Музыкант', 'Программист', 'IT-преподаватель', 'Консультант по цифровизации']
const practices = [
  { id: 'yoga', number: '01', title: 'Йога', meta: '10 лет практики · 5 лет преподавания', text: 'Йога стала частью моей жизни. Я практикую уже десять лет, пять из которых преподавал. В практике мне важны внимание, гибкость и последовательность.' },
  { id: 'sport', number: '02', title: 'Спорт', meta: 'Пауэрлифтинг · Длинные дистанции', text: 'Сочетаю силовые тренировки и бег на длинные дистанции. Пауэрлифтинг развивает силу, а бег — выносливость и умение держать темп.' },
  { id: 'music', number: '03', title: 'Музыка', meta: 'Звук · Творчество', text: 'Я музыкант. Музыка — ещё один способ выражать идеи и находить собственный ритм. Здесь появятся мои релизы и страницы артиста.' },
]
const nav = [['#technology', 'IT'], ['#life', 'Практики'], ['#music', 'Музыка']]

export default function App() {
  const [menu, setMenu] = useState(false)
  return <>
    <header className="header"><div className="wrap header-inner">
      <a className="brand" href="#top"><span className="monogram">VG</span><span>Viktor Yoga</span></a>
      <button className="menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>Меню {menu ? '−' : '+'}</button>
      <nav className={menu ? 'nav active' : 'nav'} aria-label="Навигация">{nav.map(([href, label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}</nav>
      <span className="header-note">ЛИЧНЫЙ САЙТ <i/></span>
    </div></header>
    <main id="top">
      <section className="hero wrap">
        <div className="intro-label"><i/> ПОРТФОЛИО ЛИЧНОСТИ</div>
        <h1>Viktor G<span className="period">.</span></h1>
        <div className="roles">{roles.map((role, i) => <span key={role}>{i > 0 && <b aria-hidden="true">✦</b>}{role}</span>)}</div>
        <figure className="art">
          <img src={portrait} alt="Аниме-портрет Виктора за MacBook Pro в тёмных фиолетовых тонах"/>
          <figcaption><span>VIKTOR G / VISUAL PORTRAIT</span><span>01 — 01</span></figcaption>
        </figure>
        <div className="hero-foot"><p>Код, движение и музыка. Личный сайт о том, чем я живу.</p><a className="explore" href="#technology">Узнать обо мне <span>↓</span></a></div>
      </section>
      <section id="technology" className="tech"><div className="wrap section">
        <div className="kicker"><i/> 01 / ТЕХНОЛОГИИ</div>
        <div className="tech-intro"><h2>Программирование<br/>и цифровые решения<span className="period">.</span></h2>
          <p>Я программист, IT-преподаватель и консультант по цифровизации бизнеса. Соединяю технический опыт, обучение и практический подход к задачам.</p></div>
        <div className="tech-grid">
          <article><span>01 / BUILD</span><h3>Разработка</h3><p>Создаю сайты, веб-приложения и IT-решения для бизнеса. Использую современные технологии и уделяю внимание удобству интерфейсов.</p></article>
          <article><span>02 / TEACH</span><h3>Преподавание</h3><p>Объясняю программирование и IT-понятия через практику, помогаю осваивать инструменты разработки.</p></article>
          <article><span>03 / CONSULT</span><h3>Консалтинг</h3><p>Помогаю бизнесу выбирать и внедрять цифровые решения, автоматизировать процессы и планировать развитие IT.</p></article>
        </div>
      </div></section>
      <section id="life" className="wrap section">
        <div className="kicker"><i/> 02 / ПРАКТИКИ</div>
        <h2>За пределами кода<span className="period">.</span></h2>
        <div className="life-grid">{practices.map(p => <article id={p.id} key={p.id} className="life-card">
          <div className="life-number">/{p.number}<span>✦</span></div><h3>{p.title}</h3><div className="meta">{p.meta}</div><p>{p.text}</p>
          {p.id === 'music' && <div className="platforms"><span>Spotify</span><span>Яндекс Музыка</span><span>VK Музыка</span><small>Ссылки на релизы скоро</small></div>}
        </article>)}</div>
      </section>
    </main>
    <footer className="footer"><div className="wrap"><a className="brand" href="#top"><span className="monogram">VG</span><span>Viktor Yoga</span></a><a href="#top">Наверх ↑</a></div></footer>
  </>
}
