function showDetail(title, desc, price) {
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDescription').innerText = desc;
    document.getElementById('modalPrice').innerText = "Harga: " + price;
    
    const modal = document.getElementById('menuModal');
    modal.style.display = "block";
    
    // Mencegah body utama ikut scroll saat modal terbuka
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById('menuModal');
    modal.style.display = "none";
    
    // Mengaktifkan kembali scroll body
    document.body.style.overflow = "auto";
}

// Menutup modal jika user klik di area gelap (luar box putih)
window.onclick = function(event) {
    const modal = document.getElementById('menuModal');
    if (event.target == modal) {
        closeModal();
    }
}