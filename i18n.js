// Tradução PT / EN do portfólio.
// Para mudar um texto: edite aqui, nas duas línguas, usando a mesma chave do data-i18n no index.html.
(function () {
    var textos = {
        pt: {
            subtitle: '<strong>Técnico em Eletrônica e Eletrotécnica</strong> &amp; <strong>Aprendendo Programação</strong>',
            about_title: 'Sobre mim',
            about_1: 'Sou formado em <strong>Eletrotécnica</strong> e trabalho com <strong>Eletrônica</strong>. Atualmente sou <strong>Técnico em Desenvolvimento de Sistemas</strong>.',
            about_2: 'Busco conhecimento na área de <strong>Programação</strong> para me aperfeiçoar e trabalhar com isso no futuro.',
            learn_title: 'O que busco aprender?',
            html: 'HTML é uma linguagem de marcação usada para construir páginas web.',
            css: 'CSS (Cascading Style Sheets) é o mecanismo para adicionar estilo a uma página web.',
            js: 'JavaScript é uma linguagem de programação interpretada, de alto nível, com tipagem dinâmica fraca e multiparadigma.',
            py: 'Python é uma linguagem de programação de alto nível, interpretada, orientada a objetos e funcional, com tipagem dinâmica e forte.',
            portfolio_title: 'PORTFÓLIO',
            portfolio_wip: 'Ainda está em construção 😉',
            social_title: 'Redes sociais',
            to_top: 'Voltar ao topo ↑'
        },
        en: {
            subtitle: '<strong>Electronics and Electrotechnical Technician</strong> &amp; <strong>Learning Programming</strong>',
            about_title: 'About Me',
            about_1: 'I have a degree in <strong>Electrotechnics</strong> and work with <strong>Electronics</strong>. I am currently a <strong>Systems Development Technician</strong>.',
            about_2: 'I am looking for knowledge in the area of <strong>Programming</strong> to improve myself and work with it in the future.',
            learn_title: 'What do I seek to learn?',
            html: 'HTML is a markup language used to build web pages.',
            css: 'Cascading Style Sheets is a mechanism for adding styles to a web page.',
            js: 'JavaScript is a high-level, interpreted, weakly and dynamically typed, multi-paradigm programming language.',
            py: 'Python is a high-level, interpreted, object-oriented and functional programming language with dynamic and strong typing.',
            portfolio_title: 'PORTFOLIO',
            portfolio_wip: "It's still under construction 😉",
            social_title: 'Social Media',
            to_top: 'Back to top ↑'
        }
    };

    function aplicar(lang) {
        var t = textos[lang];
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var k = el.getAttribute('data-i18n');
            if (t[k] !== undefined) el.innerHTML = t[k];
        });
        var btn = document.getElementById('lang-toggle');
        if (btn) btn.textContent = lang === 'pt' ? 'EN' : 'PT';
        try { localStorage.setItem('lang', lang); } catch (e) {}
        atual = lang;
    }

    var atual = 'pt', salvo = null;
    try { salvo = localStorage.getItem('lang'); } catch (e) {}
    var inicial = salvo || ((navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en');
    aplicar(inicial);

    document.getElementById('lang-toggle').addEventListener('click', function () {
        aplicar(atual === 'pt' ? 'en' : 'pt');
    });
})();
