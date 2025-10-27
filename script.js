// Pesan selamat datang
window.onload = function() {
  alert("Selamat datang !!");
};

// Validasi form
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // cegah form terkirim langsung

  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();

  if (nama === "" || email === "") {
    alert("Semua kolom harus diisi!");
  } else {
    alert(`Terima kasih, ${nama}! Pesanmu telah dikirim.`);
    this.reset(); // kosongkan form setelah submit
  }
});
