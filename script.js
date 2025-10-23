// 🌊 DATA TOKOH UTAMA MOANA 2 🌊 (Data tetap sama)
const moanaCharacters = [
    // ... (Data tokoh Anda) ...
    {
        name: "Moana",
        role: "Pemimpin Perjalanan & Penjelajah",
        actor: "Auliʻi Cravalho",
        description: "Tiga tahun setelah petualangan pertamanya, Moana kini harus menjalankan misi yang lebih luas, menyatukan kembali pulau-pulau Oseania yang terpisah oleh kutukan. Ia adalah navigator yang berani dan bijaksana.",
        image: "download (7).jpg"
    },
    {  
        name: "Maui",
        role: "Dewa Setengah Dewa Angin & Laut",
        actor: "Dwayne Johnson",
        description: "Maui kembali dengan humor dan keahliannya yang khas. Meskipun terkadang sombong, ia adalah sahabat yang loyal dan tak tergantikan, menggunakan kail ikannya untuk membantu Moana di tengah lautan luas.",
        image: "Maui.jpg"
    },
    {  
        name: "Loto",
        role: "Insinyur Kapal",
        actor: "Rose Matafeo",
        description: "Anggota kru baru Moana. Loto adalah seorang perajin wanita yang cerdas dan unik dari Motunui, bertanggung jawab atas desain dan perbaikan kapal dalam perjalanan misi penting ini.",
        image: "Loto.jpg"
    },
    {  
        name: "Kele",
        role: "Petani & Tetua yang Sinis",
        actor: "David Fane",
        description: "Petani tua yang pemarah dan suka menggerutu dari Motunui, namun ia adalah ahli dalam hal bertani dan menyediakan makanan. Ia ikut dalam pelayaran, membawa warna komedi dan kebijaksanaan yang enggan.",
        image: "KELE.jpg"
    }, 
    {  
        name: "Moni",
        role: "Sejarawan & Penggemar Maui",
        actor: "Hualalai Chung",
        description: "Seorang pendongeng yang memiliki tubuh kekar dan merupakan penggemar berat Maui. Meskipun besar, ia hangat dan membawa pengetahuan tentang legenda dan cerita rakyat Oseania.",
        image: "moni part 2.jpg"
    }, 
    { 
         name: "Simea",
        role: "Adik dari Moana",
        actor: "Khaleesi Lambert-Tsuda",
        description: "Simea adalah adik perempuan moana yang membawa keceriaan dan energi baru ke Pulau Motunui, sambil memberikan tantangan emosional bagi Moana yang harus pergi berpetualang.",
        image: "7a1a65f6-9f31-4b35-af7c-550e7e7d1ded.jpg"
    },
        
    {  
        name: "Nalo",
        role: "Dewa Badai (Antagonis)",
        actor: "Tofiga Fepulea'i",
        description: "Musuh utama yang mengutuk Pulau Motufetu. Sebagai dewa badai, kekuatannya sangat besar dan ia berusaha memisahkan penduduk pulau-pulau Oseania.",
        image: "NALO.jpg"
    }, 
    { 
        name: "Matangi",
        role: "penjaga portal yang dikutuk",
        actor: "Awhimai Fraser",
        description: "Matangi adalah penjaga portal yang dikutuk yang berfungsi sebagai rintangan, penantang Maui, dan akhirnya menjadi kunci untuk memahami kutukan Nalo, yang membantu Moana dalam misinya.",
        image: "Matangi de Moana.jpg"
    },
    { 
        name: "Nenek Tala",
        role: "Nenek Moana",
        actor: "Rachel House",
        description: "Nenek Tala adalah mentor spiritual, penjaga kebijaksanaan leluhur, dan motivator utama yang mengarahkan Moana pada takdirnya untuk menjadi seorang Wayfinder dan menyelamatkan rakyatnya.",
        image: "Gramma Tala, Moana's grandmother.jpg"
    },  
    {
        name: "Sina",
        role: "Ibu Moana",
        actor: "Nicole Scherzinger",
        description: "memberikan nasihat krusial (agar Moana tidak berlayar sendirian) dan menyediakan dukungan emosional, sekaligus menjadi figur keluarga di Motunui.",
        image: "Sina.jpg"  
    },

];

const characterContainer = document.getElementById('character-container');

/**
 * Fungsi untuk membuat dan menampilkan kartu tokoh di DOM.
 */
function renderCharacters() {
    moanaCharacters.forEach((character, index) => { // Tambahkan 'index' untuk ID unik
        // 1. Buat elemen utama kartu
        const card = document.createElement('div');
        card.classList.add('character-card');

        // 2. Elemen Gambar (yang akan dipencet)
        const image = document.createElement('img');
        image.src = character.image;
        image.alt = `Foto Tokoh ${character.name}`;
        
        // 3. Konten Statis (Nama, Peran, Pengisi Suara)
        const content = document.createElement('div');
        content.classList.add('card-content');
        
        const name = document.createElement('h2');
        name.textContent = character.name;

        const actor = document.createElement('p');
        actor.innerHTML = `Pengisi Suara: <strong>${character.actor}</strong>`;

        const roleTag = document.createElement('span');
        roleTag.classList.add('role-tag');
        roleTag.textContent = character.role;

        // 4. Elemen Deskripsi (yang disembunyikan)
        const description = document.createElement('p');
        description.classList.add('description');
        // Berikan ID unik agar bisa ditarget oleh klik pada foto
        const descriptionId = `desc-${index}`; 
        description.id = descriptionId;
        description.textContent = character.description;

        // 5. LOGIKA KLIK (Saat Foto Dipencet)
        image.style.cursor = 'pointer';
        image.addEventListener('click', () => {
            // Ambil elemen deskripsi berdasarkan ID-nya
            const targetDescription = document.getElementById(descriptionId);
            
            // Toggle (tambahkan atau hapus) kelas 'show'
            targetDescription.classList.toggle('show');
            
            // Opsional: Gulir (scroll) ke kartu setelah deskripsi muncul
            if (targetDescription.classList.contains('show')) {
                 card.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });


        // 6. Susun elemen-elemen di dalam kartu
        // NOTE: Deskripsi diletakkan di luar elemen 'content' agar terpisah
        content.appendChild(name);
        content.appendChild(actor);
        content.appendChild(roleTag);
        // Konten statis selesai

        // 7. Gabungkan semua ke dalam kartu
        card.appendChild(image);
        card.appendChild(content);
        card.appendChild(description); // <--- Deskripsi kini di sini (di luar 'content')

        // 8. Tambahkan kartu ke container utama di HTML
        characterContainer.appendChild(card);
    });
}

// Jalankan fungsi saat seluruh halaman dimuat
document.addEventListener('DOMContentLoaded', renderCharacters);