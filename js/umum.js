// Dipakai semua halaman: tombol ke atas dan animasi muncul
(() => {
    const tombol = document.querySelector('.ke-atas');
    const atur = () => tombol.style.display = scrollY > 300 ? 'grid' : 'none';
    addEventListener('scroll', atur); atur();
    tombol.addEventListener('click', e => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });

    const pengamat = new IntersectionObserver(daftar => daftar.forEach(e => {
        if (!e.isIntersecting) return;
        e.target.classList.replace('akan-muncul', 'sudah-muncul');
        pengamat.unobserve(e.target);
    }), { threshold: .08 });
    const sasaran = '.page-banner .container, .blok > h2, .blok > p, .blok .row > [class*="col-"], .tabel-wrap, .daftar-ref, .peta-kontak, .map-workspace, .nav-pills, .tab-content, .kaki-isi > div';
    document.querySelectorAll(sasaran).forEach(el => {
        if (el.closest('.wow')) return;          // sudah dianimasikan WOW
        el.classList.remove('wow');
        el.classList.add('akan-muncul');
        pengamat.observe(el);
    });
})();
