// Data kontak diambil dari tulisan di kontak.html, jadi cukup edit file itu saja
const teks = id => document.getElementById(id).textContent.trim();
const nilai = id => document.getElementById(id).value.trim();

// Peta mengikuti alamat bila sudah diganti
const alamat = teks('k-alamat');
if (alamat && !alamat.startsWith('Tulis alamat')) {
    document.getElementById('peta-kontak').src =
        'https://www.google.com/maps?q=' + encodeURIComponent(alamat) + '&output=embed';
}

document.getElementById('form-pesan').addEventListener('submit', e => {
    e.preventDefault();
    const status = document.getElementById('status-pesan');
    const judul = nilai('subjek');
    const isi = `Nama: ${nilai('nama')}\nEmail: ${nilai('email')}\n\n${nilai('pesan')}`;

    if (e.submitter && e.submitter.value === 'wa') {
        // 08..., 8..., +62... semuanya diubah menjadi 62...
        const nomor = teks('k-hp').replace(/\D/g, '').replace(/^0/, '62').replace(/^8/, '628');
        if (nomor.length < 10) { status.textContent = 'Nomor HP di halaman ini belum diganti dengan nomor asli.'; return; }
        window.open(`https://wa.me/${nomor}?text=${encodeURIComponent(judul + '\n' + isi)}`, '_blank');
        status.textContent = 'WhatsApp dibuka. Tekan tombol kirim di sana.';
    } else {
        const email = teks('k-email');
        if (!email.includes('@') || email.endsWith('@contoh.com')) { status.textContent = 'Email di halaman ini belum diganti dengan email asli.'; return; }
        location.href = `mailto:${email}?subject=${encodeURIComponent(judul)}&body=${encodeURIComponent(isi)}`;
        status.textContent = 'Aplikasi email dibuka. Tekan tombol kirim di sana.';
    }
});
