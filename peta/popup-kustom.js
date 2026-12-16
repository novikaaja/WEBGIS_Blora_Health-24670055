// Merapikan popup peta qgis2web: judul kecamatan, label ramah, angka berformat.
// Dipasang di tiap peta dengan: <script src="../popup-kustom.js"></script>
(() => {
    const LAPISAN = {
        fasilitas: {
            judul: 'Jumlah fasilitas kesehatan', total: 'Total fasilitas',
            kolom: [['RS_Umum', 'Rumah Sakit Umum'], ['RS_Khusus', 'Rumah Sakit Khusus'], ['PKM_RI', 'Puskesmas Rawat Inap'],
                    ['PKM_NRI', 'Puskesmas Non Rawat Inap'], ['Klinik_Pra', 'Klinik Pratama'], ['Posyandu', 'Posyandu']]
        },
        sarana: {
            judul: 'Jumlah sarana kesehatan', total: 'Total sarana',
            kolom: [['S_RS', 'Rumah Sakit'], ['S_Pusk', 'Puskesmas'], ['S_Pustu', 'Puskesmas Pembantu'], ['S_Apotek', 'Apotek'],
                    ['S_KlnUtama', 'Klinik Utama (Unit)'], ['S_BalaiKes', 'Balai Kesehatan'], ['S_KlnPrtm', 'Klinik Pratama']]
        },
        penduduk: {
            judul: 'Jumlah penduduk', total: null,
            kolom: [['Pddk_Ribu', 'Jumlah Penduduk (Ribu)'], ['Laju_Tmbh', 'Laju Pertumbuhan per Tahun (%)'], ['Pct_Pddk', 'Persentase Penduduk (%)'],
                    ['Kepadatan', 'Kepadatan (per km²)'], ['Rasio_JK', 'Rasio Jenis Kelamin']]
        }
    };
    const jenis = ket => ket.some(k => k.endsWith('Pddk_Ribu')) ? 'penduduk' : ket.some(k => k.endsWith('S_RS')) ? 'sarana' : 'fasilitas';
    const angka = v => { const n = Number(String(v).replace(',', '.')); return isNaN(n) ? v : n.toLocaleString('id-ID'); };

    const css = document.createElement('style');
    css.textContent = `
    .ol-popup{width:300px;max-width:82vw;padding:0!important;border:0!important;border-radius:14px!important;overflow:hidden!important;font-family:'DM Sans',system-ui,sans-serif}
    .ol-popup-closer{top:8px!important;right:10px!important;width:24px;height:24px;line-height:22px;text-align:center;border-radius:50%;background:rgba(255,255,255,.2);color:#fff!important;font-size:0}
    .ol-popup-closer:after{content:"×"!important;font-size:18px}
    .kartu-kepala{background:linear-gradient(120deg,#123f34,#18765d);color:#fff;padding:10px 40px 10px 14px}
    .ol-popup.turun{bottom:auto!important;top:16px!important}
    .kartu-kepala small{display:block;opacity:.75;font-size:11px;letter-spacing:.8px;text-transform:uppercase}
    .kartu-kepala strong{font-size:18px;line-height:1.2}
    .kartu-judul{padding:8px 14px 2px;font-size:12px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:#18765d}
    .kartu ul{margin:0;padding:0 8px 8px;list-style:none}
    .kartu li{display:flex;justify-content:space-between;gap:12px;padding:4px 8px;border-radius:6px;font-size:13px;color:#2d3f37}
    .kartu li:nth-child(odd){background:#f1f7f3}
    .kartu li b{font-size:14px;color:#123f34;white-space:nowrap}
    .kartu-total{display:flex;justify-content:space-between;margin:0 12px 12px;padding:7px 10px;border-radius:10px;background:#d9f2e3;color:#123f34;font-weight:700}`;
    document.head.appendChild(css);

    const isi = document.getElementById('popup-content');
    let sibuk = false;
    new MutationObserver(() => {
        if (sibuk || !isi.querySelector('table') || isi.querySelector('.kartu')) return;
        const pasang = {};
        isi.querySelectorAll('td').forEach(td => {
            const label = (td.querySelector('strong') || {}).textContent || '';
            pasang[label.replace(/:\s*$/, '').trim()] = td.textContent.replace(label, '').trim();
        });
        const kunci = Object.keys(pasang), tipe = jenis(kunci), L = LAPISAN[tipe];
        const ambil = akhiran => pasang[kunci.find(k => k.endsWith(akhiran))];
        const nama = pasang.kecamata || pasang.kecamatan || '';
        const total = L.total && ambil('Total_Fask');
        sibuk = true;
        isi.innerHTML = `<div class="kartu"><div class="kartu-kepala"><small>Kecamatan</small><strong>${nama}</strong></div>
            <div class="kartu-judul">${L.judul}</div>
            <ul>${L.kolom.map(([k, t]) => `<li><span>${t}</span><b>${angka(ambil(k))}</b></li>`).join('')}</ul>
            ${total ? `<div class="kartu-total"><span>${L.total}</span><span>${angka(total)}</span></div>` : ''}</div>`;
        sibuk = false;
        // bila titik klik di bagian atas peta, kartu dibuka ke arah bawah
        const po = window.overlayPopup, kotak = document.getElementById('popup');
        if (po && po.getPosition()) kotak.classList.toggle('turun', map.getPixelFromCoordinate(po.getPosition())[1] < 360);
    }).observe(isi, { childList: true, subtree: true });
})();
