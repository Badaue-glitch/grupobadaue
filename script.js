document.addEventListener("DOMContentLoaded", () => {

    const pages = document.querySelectorAll('.page');

    function showPage(id) {
        pages.forEach(p => p.classList.remove('active'));
        document.getElementById(id).classList.add('active');
    }

    // navegação interna
    document.querySelectorAll('.btn[data-target]').forEach(btn => {
        btn.addEventListener('click', () => {
            showPage(btn.dataset.target);
        });
    });

    // whatsapp
    document.querySelectorAll('.btn.whatsapp').forEach(btn => {
        btn.addEventListener('click', () => {
            const number = btn.dataset.number;
            const msg = encodeURIComponent("Olá, gostaria de receber mais informações.");
            window.open(`https://wa.me/${number}?text=${msg}`, '_blank');
        });
    });

    // links externos
    document.querySelectorAll('.btn.link').forEach(btn => {
        btn.addEventListener('click', () => {
            window.open(btn.dataset.url, '_blank');
        });
    });

    // PDFs
    document.querySelectorAll('.btn.pdf').forEach(btn => {
        btn.addEventListener('click', () => {
            window.open(btn.dataset.pdf, '_blank');
        });
    });

    // scroll indicator fade
    document.querySelectorAll('.content').forEach(box => {
        box.addEventListener('scroll', () => {
            const indicator = box.closest('.page')?.querySelector('.scroll-indicator');
            if (indicator && box.scrollTop > 20) {
                indicator.style.opacity = '0';
            }
        });
    });

});
