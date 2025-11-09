document.addEventListener('DOMContentLoaded', function() {  // 202431144 ARMANDO SIANIPAR
    // Menunggu seluruh elemen HTML selesai dimuat sebelum menjalankan script

    const headers = document.querySelectorAll('.content-section h3'); 
    // Mengambil semua elemen <h3> di dalam section dengan class 'content-section' // 202431144 ARMANDO SIANIPAR

    headers.forEach(header => { 
        // Melakukan iterasi untuk setiap <h3>
        header.addEventListener('click', function() {  // 202431144 ARMANDO SIANIPAR
            // Menambahkan event ketika judul section diklik

            const section = this.parentElement;  
            // Mengambil elemen induk (section) dari <h3> yang diklik // 202431144 ARMANDO SIANIPAR
            const paragraphs = section.querySelectorAll('p');  
            // Mengambil semua paragraf di dalam section tersebut // 202431144 ARMANDO SIANIPAR

            const isHidden = Array.from(paragraphs).every(p => p.style.display === 'none');
            // Mengecek apakah semua paragraf sedang disembunyikan (display: none) // 202431144 ARMANDO SIANIPAR

            if (!isHidden) { 
                // Jika paragraf masih tampil // 202431144 ARMANDO SIANIPAR
                const konfirmasi = confirm("Apakah Anda ingin menyembunyikan semua teks di bagian ini?");
                // Menampilkan dialog konfirmasi // 202431144 ARMANDO SIANIPAR
                if (konfirmasi) {
                    paragraphs.forEach(p => p.style.display = 'none');
                    // Menyembunyikan semua paragraf jika dikonfirmasi // 202431144 ARMANDO SIANIPAR
                }
            } else {
                // Jika semua paragraf sedang disembunyikan
                const konfirmasi = confirm("Apakah Anda ingin menampilkan kembali teks di bagian ini?");
                if (konfirmasi) {
                    paragraphs.forEach(p => p.style.display = 'block');
                    // Menampilkan kembali semua paragraf // 202431144 ARMANDO SIANIPAR
                }
            }
        });
    });

    const toggleSwitch = document.getElementById('styleToggle'); 
    // Mengambil elemen checkbox (switch)
    const switchLabel = document.getElementById('switchLabel');  // 202431144 ARMANDO SIANIPAR
    // Mengambil elemen label untuk menampilkan status mode

    toggleSwitch.addEventListener('change', function() { 
        // Event listener untuk perubahan status checkbox (on/off)
        document.body.classList.toggle('berantakan'); 
        // Menambahkan atau menghapus class 'berantakan' pada body // 202431144 ARMANDO SIANIPAR

        if (document.body.classList.contains('berantakan')) { 
            // Jika class 'berantakan' aktif
            switchLabel.textContent = 'Mode Berantakan'; 
            // Ganti teks label menjadi “Mode Berantakan” // 202431144 ARMANDO SIANIPAR
        } else {
            switchLabel.textContent = 'Mode Rapi'; 
            // Jika dinonaktifkan, ubah teks label kembali menjadi “Mode Rapi” // 202431144 ARMANDO SIANIPAR
        }
    });
});
