document.addEventListener('DOMContentLoaded', function () {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImg');
  const closeBtn = modal.querySelector('.modal-close');

  function openModal(src, altText = '') {
    modalImg.src = src;
    modalImg.alt = altText;
    modal.setAttribute('aria-hidden', 'false');
    modal.style.display = 'flex';
  }

  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    modal.style.display = 'none';
    modalImg.src = '';
  }

  const images = document.querySelectorAll('.card-img-top');
  images.forEach(img => {
    img.addEventListener('click', function (e) {
      const full = img.getAttribute('data-full') || img.src;
      openModal(full, img.alt || '');
    });
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });
});

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault(); // mencegah form submit default

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        alert("Semua form harus diisi terlebih dahulu!");
    } else {
        alert("Form berhasil dikirim!");
        // Reset form
        document.getElementById("contactForm").reset();
    }
});

document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if(name === "" || email === "" || message === ""){
        alert("Semua form harus diisi terlebih dahulu!");
    } else {
        alert("Form berhasil dikirim!");
        document.getElementById("contactForm").reset();
    }
});

// --------------------
// Music Player & Kaset
// --------------------
const audio = document.getElementById("audioPlayer");
const cassette = document.getElementById("cassette");
const lyricsDiv = document.getElementById("lyrics");

