(function () {
    var reduzir = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Aparecer suave ao rolar (só o que está abaixo da primeira tela) */
    if ('IntersectionObserver' in window && !reduzir) {
        var alvos = document.querySelectorAll('hr.style1, h2.style4, p.style2, .projeto, .wa-wrap, #icons02, #buttons02');
        var io = new IntersectionObserver(function (itens) {
            itens.forEach(function (it) {
                if (!it.isIntersecting) return;
                var el = it.target;
                io.unobserve(el);
                el.classList.add('in');
                setTimeout(function () { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 1000);
            });
        }, { threshold: 0.12 });
        var grupo = 0;
        alvos.forEach(function (el) {
            if (el.getBoundingClientRect().top < window.innerHeight) return;
            el.classList.add('rv');
            if (el.classList.contains('projeto')) el.style.transitionDelay = (grupo++ % 2) * 0.1 + 's';
            io.observe(el);
        });
    }

    /* Voltar ao topo: rápido, sem recarregar e sem piscar quando já está no topo */
    var botao = document.querySelector('#buttons02 a');
    if (botao) {
        window.addEventListener('click', function (e) {
            if (!botao.contains(e.target)) return;
            e.preventDefault();
            e.stopPropagation();
            if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
            var y0 = window.scrollY;
            if (y0 < 2) return;
            if (reduzir) { window.scrollTo(0, 0); return; }
            var dur = Math.min(450, 150 + y0 / 8), t0 = null;
            (function passo(t) {
                if (t0 === null) t0 = t;
                var p = Math.min((t - t0) / dur, 1), k = 1 - Math.pow(1 - p, 3);
                window.scrollTo(0, y0 * (1 - k));
                if (p < 1) requestAnimationFrame(passo);
            })(performance.now());
        }, true);
    }
})();
