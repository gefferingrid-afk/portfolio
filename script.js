const DADOS = {

    nome: "Ingrid Geffer",
    papel: ["desenvolvedora de sistemas", "estudante & builder", "curiosa por tecnologia"],
    status: "disponivel para projetos", 

    bio: "Olá tenho 17 anos,atualmente estou cursando o segundo ano do ensino médio integrado com o curso Ténico em Desenvolvimento de Sistemas no Colégio Estadual José Pioli(Itaperuçu-PR).Tenho interesse na area,gosto de fazer e estilizar sites e tenho um curso básico de Administração.",

    sobre: {
        paragrafo1: " Comecei no curso técnico de Desenvolvimento de Sistemas da minha escola aos 15 anos, em 2025, por curiosidade pela área. Continuei estudando e, no início deste ano, consegui uma oportunidade de estágio. Estar no mercado de trabalho há 6 meses me ajuda a continuar evoluindo,e o que eu mais gosto de resolver na programação são os desafios de lógica.",
        paragrafo2: " O meu objetivo atual é apresentar a minha evolução e mostrar o que construí ao longo do curso. Como já estou estagiando, meu foco é demonstrar na prática os resultados do que venho estudando.",
        timeline: [
            {data: "2025", texto: "Início do curso de <strong>Desenvolvimento de Sistemas</strong>."},
            {data: "2026", texto: "Primeiro projeto em equipe: <strong>Hidro-Alerta</strong>"},
            {data: "2026", texto: "Primeiro projeto individual: <strong>Alura+ </strong>"},
            {data: "2026", texto: "Segundo projeto individual: <strong>Tabela interativa</strong> e <strong>Tabela fixa</strong>"},
            {data: "2026", texto: "Aprofundamento em <strong>Back-end</strong> e <strong>Front-end</strong>"},
        ],
    },
    curriculoUrl: "Curriculo_Ingrid.pdf",

    email: "ingridkamilygeffer@gmail.com",

    redes: [
        {nome: "GitHub", url:"https://github.com/gefferingrid-afk"},
        {nome: "LinkedIn", url: "https://www.linkedin.com/feed/"},
        {nome: "Instagram", url: "https://www.instagram.com/ingrid_kamily02?xtok=ZGZsenRzMjV0djEw"},
    ],
    

    projetos: [
        {
            versao: "v1.0",
            titulo: "Alura Plus",
            data: "Mar 2026",
            descricao: "O projeto é uma landing page promocional para o Alura Plus (Combo+), criada com HTML e CSS em tema escuro para apresentar os planos de assinatura, os recursos da plataforma (como assistir offline e em vários dispositivos) e os links institucionais no rodapé.",
            tags:["HTML", "CSS"],
            imagem: "screenshot2.png",
            linkDemo: "https://alura-plus-alpha-sable.vercel.app/",
            linkRepo: "https://github.com/gefferingrid-afk/Alura_plus"
        },
        {
            versao: "v1.1",
            titulo: "Tabela Interativa",
            data: "Set 2026",
            descricao: "O projeto é um sistema web dinâmico de controle de estoque feito com HTML, CSS e JavaScript. Ele permite cadastrar produtos por meio de um formulário (nome, categoria, preço e quantidade) e os adiciona automaticamente a uma tabela responsiva, gerando o ID, a formatação de moeda em reais e a etiqueta de status do estoque (Em Estoque, Baixo Estoque ou Esgotado).",
            tags:["HTML", "CSS", "Script"],
            imagem: "screenshot.png",
            linkDemo: "https://tabela-interativa-olive.vercel.app/",
            linkRepo: "https://github.com/gefferingrid-afk/Tabela-Interativa"
        },
        {
            versao: "v1.2",
            titulo: "Tabela Fixa",
            data: "Jun 2026",
            descricao: "O projeto é uma página web estática de controle escolar feita com HTML e CSS. Ela organiza os dados dos alunos em uma tabela (matrícula, nome, série, turma e média) e exibe etiquetas para indicar a situação final de cada estudante (Aprovado ou Reprovado).",
            tags:["HTML", "CSS"],
            imagem: "screenshot3.png",
            linkDemo: "https://tabela-alunos123.vercel.app/",
            linkRepo: "https://github.com/gefferingrid-afk/Tabela_alunos"
        },
        {
            versao: "v1.3",
            titulo: "HidroAlerta",
            data: "Out 2026",
            descricao: "Um site de avisos climáticos da minha cidade e região",
            tags:["HTML"],
            imagem: "screenshot4.png",
            linkDemo: "https://hidroalerta.my.canva.site/",
            linkRepo: "https://github.com/gefferingrid-afk/HidroAlerta.git"
        },
    ],

    skills:[
        {categoria: "Front-End", itens: ["HTML", "CSS", "JavaScript"] },
        {categoria: "Back-End", itens: ["JAVA", "Python", "C++"] },
        {categoria: "Dados", itens: ["MySQL", "SQL Server"] },
        {categoria: "Ferramentas", itens: ["Git", "GitHub", "VS Code", "Vercel", "Canva"] },

    ],
};

document.addEventListener("DOMContentLoaded", () => {
    renderConteudo();
    iniciarTema();
    iniciarMenuMobile();
    iniciarTypingEfeito();
    iniciarFiltrosDeProjetos();
    iniciarCopiarEmail();
    iniciarBotaoTopo();
    iniciarLogAnimado();
});

function renderConteudo(){
    setText("nav-nome", DADOS.nome);
    setText("destaque-nome", DADOS.nome);
    setText("texto-status", DADOS.status);
    setText("destaque-bio", DADOS.bio);
    setText("rodape-nome", DADOS.nome);
    setText("rodape-ano", new Date().getFullYear());
    document.title = `${DADOS.nome} - Portfólio`;

    setText("sobre-paragrafo-1", DADOS.sobre.paragrafo1);
    setText("sobre-paragrafo-2", DADOS.sobre.paragrafo2);

    const cv = document.getElementById("contato-curriculo");
    if (cv) cv.href = DADOS.curriculoUrl;

    const tl = document.getElementById("sobre-linha-tempo");
    tl.innerHTML = DADOS.sobre.timeline.map(item => `
        <li>
            <span class="linha-data"> ${item.data}</span>
            <span class="linha-texto">${item.texto}</span>
        </li>
     `).join("");

     const socialsHtml = DADOS.redes.map( r => `<li> <a href="${r.url}" target="_blank" rel="noopener"> ${r.nome} </a> </li>`).join("");
     document.getElementById("destaque-redes").innerHTML = socialsHtml;
     document.getElementById("contato-redes").innerHTML = socialsHtml;

     const timeline = document.getElementById("projetos-linha-tempo");
     timeline.innerHTML = DADOS.projetos.map((p, i) => `
        <article class="projeto" data-tags="${p.tags.join(",").toLowerCase()}">
            <div class="projeto__versao">${p.versao}</div>
            <div class="projeto__info">
                <h3 class="projeto__titulo">${p.titulo}</h3>
                <p class="projeto__meta">${p.data}</p>
                <p class="projeto__descricao">${p.descricao}</p>
                <div class="projeto__tags">
                    ${p.tags.map(t => `<span class="etiqueta">${t}</span>`).join("")}
                </div>
                <div class="projeto__links">
                    ${p.linkDemo ? `<a href="${p.linkDemo}" target="_blank" rel="noopener"> Ver demo -> </a>` : ""}
                    ${p.linkRepo ? `<a href="${p.linkRepo}" target="_blank" rel="noopener"> Código -> </a>` : ""}
                </div>
            </div>
            <div class="projeto__miniatura">
                ${p.imagem ? `<img src="${p.imagem}" alt="Captura de tela de ${p.titulo}">` : `<span> screenshot do projeto</span>`}
            </div>
        </article>
    `).join("");

     const tags = new Set();
     DADOS.projetos.forEach(p => p.tags.forEach(t => tags.add(t)));
     const filters = document.getElementById("projetos-filtros");
     filters.innerHTML = `<button class="filtro-botao esta-ativo" data-filter="todos">todos</button>`+
        [...tags].map(t => `<button class="filtro-botao" data-filter="${t.toLowerCase()}">${t}</button>`).join("");

    const skillsWrap = document.getElementById("habilidades-grupos");
    skillsWrap.innerHTML = DADOS.skills.map(g => `
        <div class="habilidade-grupo">
            <h3>${g.categoria}</h3>
            <div class="habilidade-grupo__tags">
               ${g.itens.map(i => `<span class="habilidade-etiqueta">${i}</span>`).join("")}
            </div>
        </div>
    `).join("");
}

function setText(id, value){
    const el = document.getElementById(id);
    if (el) el.textContent = value;
}

function iniciarTema(){
    const btn = document.getElementById("alternar-tema");
    const salvo = localStorage.getItem("portfolio-theme")
    if (salvo) document.documentElement.setAttribute("data-theme", salvo);

    btn.addEventListener("click", () => {
        const atual = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        const novo = atual === "light" ? "dark" : "light";
        if (novo === "dark"){
            document.documentElement.removeAttribute("data-theme");
        }else {
            document.documentElement.setAttribute("data-theme", "light");
        }
        localStorage.setItem("portfolio-theme", novo);
    });
}
function iniciarMenuMobile(){
    const burger = document.getElementById("menu-hamburguer");
    const links = document.getElementById("menu-links");

    burger.addEventListener("click", () => {
        const aberto = burger.getAttribute("aria-expanded") === "true";
        burger.setAttribute("aria-expanded", String(!aberto));
        links.classList.toggle("esta-aberto");
    });

    links.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
            burger.setAttribute("aria-expanded", "false");
            links.classList.remove("esta-aberto");
        });
    });
} 
function iniciarTypingEfeito(){
    const el = document.getElementById("texto-cargo");
    const frases = DADOS.papel;
    let fraseIdx = 0, charIdx = 0, apagando = false;

    function tick(){
        const frase = frases[fraseIdx];

        if (!apagando){
            el.textContent = frase.slice(0, charIdx + 1);
            charIdx++;
            if (charIdx === frase.length){
                apagando = true;
                setTimeout(tick, 1500);
                return;
            }
        }else {
            el.textContent = frase.slice(0, charIdx -1);
            charIdx--;
            if (charIdx === 0){
                apagando = false;
                fraseIdx = (fraseIdx + 1) % frases.length;
            }
        }
        setTimeout(tick, apagando ? 35 : 65);
    }
    tick();
}
function iniciarFiltrosDeProjetos(){
    const chips = document.querySelectorAll(".filtro-botao");
    const projetos = document.querySelectorAll(".projeto");

    chips.forEach(chip => {
        chip.addEventListener("click", () => {
            chips.forEach(c => c.classList.remove("esta-ativo"));
            chip.classList.add("esta-ativo");
            const filtro = chip.dataset.filter;

            projetos.forEach(p => {
                const tags = p.dataset.tags.split(",");
                const mostra = filtro === "todos" || tags.includes(filtro);
                p.classList.toggle("esta-oculto", !mostra);
            });
        });
    });
}
function iniciarCopiarEmail(){
    const btn = document.getElementById("copiar-email");
    const label = document.getElementById("copiar-email-texto");

    btn.addEventListener("click", async () => {
        try{
            await navigator.clipboard.writeText(DADOS.email);
            label.textContent = " E-mail copiado!";
        }catch(e){
            label.textContent = DADOS.email;
        }
        setTimeout(() => label.textContent = "Copiar e-mail", 2200);
     });
}
    function iniciarBotaoTopo(){
        const btn = document.getElementById("voltar-topo");
        btn.addEventListener("click", () => {
            window.scrollTo({top:0, behavior: "smooth"});
    });
} 
    function iniciarLogAnimado(){
        const linhas = DADOS.projetos.slice(-3).map(p => `deploy ${p.titulo.toLowerCase().replace(/\s+/g,"-")} ${p.versao} ok`);
        const ids = ["linha-log-1", "linha-log-2", "linha-log-3"];

        ids.forEach((id, i) => {
            const el = document.getElementById(id);
            if (!el || !linhas[i]) return;
            setTimeout(() => {el.textContent = linhas[i]; }, 900 + i * 450);
    });
}
