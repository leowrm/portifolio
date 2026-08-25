const views = {
  home: {
    title: "Início",
    html: `<div class="home"><div><div class="kicker">desenvolvedor de software · canoas/rs</div><h1>Wesley<br><span>Moura</span></h1><p>Estudante de Análise e Desenvolvimento de Sistemas no IFRS e aprendiz de Engenharia de Software na Appmax. Construo soluções com foco em backend, dados e problemas reais.</p></div><img class="portrait" src="assets/wesley-moura.png" alt="Wesley Moura"></div>`,
  },
  sobre: {
    title: "Sobre",
    html: `<div class="view-head"><div><p>01 / perfil</p><h2>Sobre mim</h2></div></div><div class="about-grid"><div><p>Sou estudante de ADS no IFRS e atuo como aprendiz de Engenharia de Software na Appmax, trabalhando com PHP, Laravel e MySQL em uma plataforma financeira.</p><p>Também participei da Residência em TIC 55, onde desenvolvi um sistema de gestão para uma ONG e aprofundei meu trabalho com requisitos, back-end e integrações.</p></div><div class="facts"><div><span>FORMAÇÃO</span><b>ADS · IFRS · 2025—2028</b></div><div><span>FORMAÇÕES COMPLEMENTARES</span><b>TIC 55 · Unisinos + Instituto Brisa<br>Residência Full Stack · UniLaSalle + Instituto Eldorado</b></div><div><span>IDIOMAS</span><b>Português nativo · Inglês avançado</b></div><div><span>EXPERIÊNCIA</span><b>Appmax · Software Engineering</b></div><div><span>LOCALIZAÇÃO</span><b>Canoas, RS · Brasil</b></div></div></div>`,
  },
  stack: {
    title: "Stack",
    html: `<div class="view-head"><div><p>02 / habilidades</p><h2>Stack</h2></div><p>linguagens, frameworks e dados</p></div><div class="skill-grid"><div class="skill"><i class="devicon-java-plain colored"></i><b>Java</b><small>Maven</small></div><div class="skill"><i class="devicon-python-plain colored"></i><b>Python</b><small>Django</small></div><div class="skill"><i class="devicon-php-plain colored"></i><b>PHP</b><small>Laravel</small></div><div class="skill"><i class="devicon-c-plain colored"></i><b>C</b></div><div class="skill"><i class="devicon-html5-plain colored"></i><b>HTML</b></div><div class="skill"><i class="devicon-css3-plain colored"></i><b>CSS</b></div><div class="skill"><i class="devicon-mysql-plain colored"></i><b>MySQL</b><small>SQL</small></div><div class="skill"><i class="devicon-postgresql-plain colored"></i><b>PostgreSQL</b><small>SQL</small></div></div>`,
  },
  ferramentas: {
    title: "Ferramentas",
    html: `<div class="view-head"><div><p>03 / habilidades</p><h2>Ferramentas</h2></div></div><div class="skill-grid"><div class="skill"><i class="devicon-git-plain colored"></i><b>Git</b></div><div class="skill"><i class="devicon-github-original colored"></i><b>GitHub</b></div><div class="skill"><i class="devicon-vscode-plain colored"></i><b>VS Code</b></div><div class="skill"><i class="devicon-dbeaver-plain"></i><b>DBeaver</b></div><div class="skill"><i class="devicon-postgresql-plain colored"></i><b>pgAdmin</b></div><div class="skill"><i class="devicon-postman-plain colored"></i><b>Postman</b></div></div>`,
  },
  projetos: {
    title: "Projetos",
    html: `<div class="view-head"><div><p>04 / seleção</p><h2>Projetos</h2></div></div><div class="projects"><article class="project"><span class="project-num">01</span><div><h3>Projeto Biguá — sistema de gestão</h3><p>Aplicação full stack para uma ONG, com cadastro de membros, controle de mensalidades e integração com WhatsApp para notificações automáticas.</p><div class="project-tags"><span>Python</span><span>Django</span><span>Meta API</span></div></div></article><article class="project"><span class="project-num">02</span><div><h3>Fraud Risk Checker</h3><p>Aplicação Java de terminal que calcula o risco de golpes em mensagens usando regras de urgência, links suspeitos, dados pessoais e análise gramatical.</p><div class="project-tags"><span>Java</span><span>Maven</span><span>JLanguageTools</span></div></div></article></div>`,
  },
  contatos: {
    title: "Contatos",
    html: `<div class="view-head"><div><p>05 / vamos conversar</p><h2>Contatos</h2></div></div><div class="hobby-grid"><a class="hobby contact-card" href="https://www.linkedin.com/in/wesleyrmoura" target="_blank"><i class="devicon-linkedin-plain colored contact-icon"></i><strong class="contact-label">LinkedIn</strong></a><a class="hobby contact-card" href="https://github.com/leowrm" target="_blank"><i class="devicon-github-original colored contact-icon"></i><strong class="contact-label">GitHub</strong></a><a class="hobby contact-card" href="mailto:wesley03moura@gmail.com"><span class="mail-icon contact-icon">✉</span><strong class="contact-label">E-mail</strong></a></div>`,
  },
};
const content = document.querySelector("#content"),
  title = document.querySelector("#window-title");
function render(view) {
  const item = views[view] || views.home;
  content.innerHTML = item.html;
  title.textContent = item.title;
  document
    .querySelectorAll(".folder")
    .forEach((b) => b.classList.toggle("active", b.dataset.view === view));
  history.replaceState(null, "", "#" + view);
}
document
  .querySelectorAll(".folder")
  .forEach((b) => b.addEventListener("click", () => render(b.dataset.view)));
render(location.hash.slice(1) || "home");
