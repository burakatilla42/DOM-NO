// Basit slider
let slides = document.querySelectorAll('.slider img');
let current = 0;
setInterval(() => {
  slides[current].classList.remove('active');
  current = (current+1) % slides.length;
  slides[current].classList.add('active');
}, 3000);

// Form submit (fetch backend)
document.getElementById('orderForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const data = {
    name: fd.get('name'),
    phone: fd.get('phone'),
    note: fd.get('note')
  };
  try {
    const res = await fetch('https://your-backend-url.com/api/send-order', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(data)
    });
    const j = await res.json();
    if(res.ok) alert('Siparişiniz gönderildi!');
    else alert('Hata: '+(j.error||'Sunucu hatası'));
  } catch(err){ alert('Sunucuya bağlanırken hata oluştu: '+err.message); }
});