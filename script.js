const emailForm = document.querySelector('.cta-form');
const buttons = document.querySelectorAll('.actions .btn');

buttons.forEach((btn) => {
  btn.addEventListener('click', (event) => {
    const target = event.currentTarget.textContent.includes('Yol Haritası') ? '#konular' : '#cagir';
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  });
});

emailForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const input = emailForm.querySelector('input');
  if (!input?.value) return;

  emailForm.classList.add('success');
  emailForm.innerHTML = `<span class="pill">Teşekkürler!</span><span>İlk erişim haberini ${input.value} adresine göndereceğiz.</span>`;
});
