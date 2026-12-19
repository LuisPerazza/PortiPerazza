// Tradução PT / EN do portfólio.
// Para mudar um texto: edite aqui, nas duas línguas, usando a mesma chave do data-i18n no index.html.
(function () {
    var textos = {
        pt: {
            contato_title: 'Contato',
            contato_txt: 'Tem um projeto ou quer automatizar a sua empresa? Fale comigo.',
            wa_btn: 'Chamar no WhatsApp',
            wa_msg: 'Olá, Luis! Vi o seu portfólio e gostaria de conversar.',
            subtitle: '<strong>Técnico em Eletrônica e Eletrotécnica</strong> &amp; <strong>Desenvolvedor de Sistemas</strong>',
            about_title: 'Sobre mim',
            about_1: 'Sou formado em <strong>Eletrotécnica</strong>, trabalho com <strong>Eletrônica</strong> e <strong>impressoras digitais</strong>. Hoje também desenvolvo algumas <strong>automações</strong> para empresas.',
            about_2: 'Abaixo temos alguns dos meus últimos projetos: <strong>Ripfire Studio</strong> é o primeiro cliente do <strong>DTF Auto</strong>. Buscando melhorias e automatizando empresas.',
            learn_title: 'O que busco aprender?',
            html: 'HTML é uma linguagem de marcação usada para construir páginas web.',
            css: 'CSS (Cascading Style Sheets) é o mecanismo para adicionar estilo a uma página web.',
            js: 'JavaScript é uma linguagem de programação interpretada, de alto nível, com tipagem dinâmica fraca e multiparadigma.',
            py: 'Python é uma linguagem de programação de alto nível, interpretada, orientada a objetos e funcional, com tipagem dinâmica e forte.',
            portfolio_title: 'Projetos',
            p_ripfire: 'Loja online de camisetas personalizadas e impressão DTF: editor de estampas, montagem automática da chapa, pagamento e envio dos pedidos para a produção.',
            p_visar: 'Site da Visar, gráfica e envelopamento: portfólio de trabalhos e pedido de orçamento pelo WhatsApp.',
            p_jp: 'Plataforma de cursos de segurança do trabalho: aulas em vídeo, prova e certificado em PDF com QR Code de validação.',
            p_dtf: 'Site de pedidos de DTF para gráficas e estamparias, com marca e configuração próprias para cada empresa.',
            st_pronto: 'Pronto',
            st_construcao: 'Em construção',
            visitar: 'Visitar site',
            portfolio_wip: 'Ainda está em construção 😉',
            social_title: 'Redes sociais',
            to_top: 'Voltar ao topo ↑'
        },
        en: {
            contato_title: 'Contact',
            contato_txt: 'Have a project or want to automate your company? Talk to me.',
            wa_btn: 'Message me on WhatsApp',
            wa_msg: 'Hi Luis! I saw your portfolio and would like to talk.',
            subtitle: '<strong>Electronics and Electrotechnical Technician</strong> &amp; <strong>Systems Developer</strong>',
            about_title: 'About Me',
            about_1: 'I have a degree in <strong>Electrotechnics</strong>, work with <strong>Electronics</strong> and <strong>digital printers</strong>. Today I also build some <strong>automations</strong> for companies.',
            about_2: 'Below are some of my latest projects: <strong>Ripfire Studio</strong> is the first client of <strong>DTF Auto</strong>. Looking for improvements and automating companies.',
            learn_title: 'What do I seek to learn?',
            html: 'HTML is a markup language used to build web pages.',
            css: 'Cascading Style Sheets is a mechanism for adding styles to a web page.',
            js: 'JavaScript is a high-level, interpreted, weakly and dynamically typed, multi-paradigm programming language.',
            py: 'Python is a high-level, interpreted, object-oriented and functional programming language with dynamic and strong typing.',
            portfolio_title: 'Projects',
            p_ripfire: 'Online store for custom t-shirts and DTF printing: design editor, automatic gang sheet layout, payment, and orders sent straight to production.',
            p_visar: 'Website for Visar, a print and vehicle wrap shop: project portfolio and quote requests via WhatsApp.',
            p_jp: 'Workplace safety training platform: video lessons, a final test, and a PDF certificate with a QR code for validation.',
            p_dtf: 'DTF ordering website for print shops, with its own brand and settings for each company.',
            st_pronto: 'Live',
            st_construcao: 'In progress',
            visitar: 'Visit site',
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
        var wa = document.getElementById('wa-btn');
        if (wa) wa.href = 'https://wa.me/5547996770506?text=' + encodeURIComponent(t.wa_msg);
        try { localStorage.setItem('lang', lang); } catch (e) {}
        atual = lang;
        marcar();
    }

    function aplicarTema(tema) {
        if (tema === 'light') document.documentElement.setAttribute('data-theme', 'light');
        else document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('theme', tema); } catch (e) {}
        var m = document.querySelector('meta[name="theme-color"]');
        if (m) m.setAttribute('content', tema === 'light' ? '#FFFFFF' : '#000000');
        marcar();
    }

    function marcar() {
        var tema = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        document.querySelectorAll('#topbar [data-lang]').forEach(function (b) {
            var on = b.getAttribute('data-lang') === atual;
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on);
        });
        document.querySelectorAll('#topbar [data-tema]').forEach(function (b) {
            var on = b.getAttribute('data-tema') === tema;
            b.classList.toggle('on', on);
            b.setAttribute('aria-pressed', on);
        });
    }

    var atual = 'pt', salvo = null;
    try { salvo = localStorage.getItem('lang'); } catch (e) {}
    var inicial = salvo || ((navigator.language || 'pt').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en');
    aplicar(inicial);
    aplicarTema(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');

    document.querySelectorAll('#topbar [data-lang]').forEach(function (b) {
        b.addEventListener('click', function () { aplicar(b.getAttribute('data-lang')); });
    });
    document.querySelectorAll('#topbar [data-tema]').forEach(function (b) {
        b.addEventListener('click', function () { aplicarTema(b.getAttribute('data-tema')); });
    });
})();
