// Semua grafik mengambil angka dari js/data-statistik.js
const HIJAU = ['#123f34', '#18765d', '#5aa583', '#b5d8c5'];
Chart.defaults.font.family = "'DM Sans', sans-serif";
Chart.defaults.color = '#53675d';
Chart.defaults.maintainAspectRatio = false;

const F = DATA.fasilitas, P = DATA.penduduk, S = DATA.sarana;
const nama = baris => baris.map(r => r[0]);
// Grafik baru digambar saat terlihat di layar, batang muncul bergiliran
const grafik = (id, config) => {
    const el = document.getElementById(id);
    config.options.animation = {
        duration: 1400, easing: 'easeOutQuart',
        delay: c => c.type === 'data' && c.mode === 'default' ? c.dataIndex * 70 : 0
    };
    new IntersectionObserver(([e], o) => {
        if (e.isIntersecting) { o.disconnect(); new Chart(el, config); }
    }, { threshold: .25 }).observe(el);
};
const mendatar = (stacked = false) => ({
    indexAxis: 'y',
    plugins: { legend: { display: stacked, position: 'bottom' } },
    scales: { x: { stacked, beginAtZero: true, ticks: { precision: 0 } }, y: { stacked, ticks: { autoSkip: false } } }
});

// Kolom fasilitas: 1 RSU, 2 RS Khusus, 3 PKM Inap, 4 PKM Non Inap, 5 Klinik, 6 Posyandu
const jenis = [1, 3, 4, 5];
const jumlah = r => jenis.reduce((t, i) => t + r[i], 0);
const urut = [...F.baris].sort((a, b) => jumlah(b) - jumlah(a));

grafik('g-fasilitas', {
    type: 'bar',
    data: { labels: nama(urut), datasets: jenis.map((k, i) => ({ label: F.kolom[k], data: urut.map(r => r[k]), backgroundColor: HIJAU[i] })) },
    options: mendatar(true)
});

grafik('g-jenis', {
    type: 'doughnut',
    data: {
        labels: jenis.map(k => F.kolom[k]),
        datasets: [{ data: jenis.map(k => F.baris.reduce((t, r) => t + r[k], 0)), backgroundColor: HIJAU }]
    },
    options: { plugins: { legend: { position: 'bottom' } } }
});

const posyandu = [...F.baris].sort((a, b) => b[6] - a[6]);
grafik('g-posyandu', {
    type: 'bar',
    data: { labels: nama(posyandu), datasets: [{ label: 'Posyandu', data: posyandu.map(r => r[6]), backgroundColor: HIJAU[1] }] },
    options: { plugins: { legend: { display: false } } }
});

// Kolom kepadatan dicari dari judulnya
const iPadat = P.kolom.findIndex(k => k.startsWith('Kepadatan'));
const padat = [...P.baris].sort((a, b) => b[iPadat] - a[iPadat]);
grafik('g-kepadatan', {
    type: 'bar',
    data: { labels: nama(padat), datasets: [{ label: 'Jiwa per km²', data: padat.map(r => r[iPadat]), backgroundColor: HIJAU[1] }] },
    options: mendatar()
});

// Sarana: jumlahkan tiap kolom, lewati kolom total bila ada
const kolomSarana = S.kolom.map((k, i) => [k, i]).filter(([k, i]) => i > 0 && !/total/i.test(k));
grafik('g-sarana', {
    type: 'bar',
    data: {
        labels: kolomSarana.map(([k]) => k),
        datasets: [{ label: 'Desa/kelurahan', data: kolomSarana.map(([, i]) => S.baris.reduce((t, r) => t + r[i], 0)), backgroundColor: HIJAU[1] }]
    },
    options: mendatar()
});

// Angka ringkasan menghitung naik
document.querySelectorAll('.angka strong').forEach(el => {
    const akhir = Number(el.textContent.replace(/\./g, ''));
    let awal;
    requestAnimationFrame(function langkah(t) {
        awal ??= t;
        const p = Math.min((t - awal) / 1200, 1);
        el.textContent = Math.round(akhir * p).toLocaleString('id-ID');
        if (p < 1) requestAnimationFrame(langkah);
    });
});
