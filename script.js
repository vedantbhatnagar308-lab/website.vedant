document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('leadForm');
  const alertBox = document.getElementById('formAlert');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const phone = form.querySelector('[name="phone"]').value.trim();
    const service = form.querySelector('[name="service"]').value;

    if (!name || !email || !phone || !service) {
      showAlert('Please fill in all required fields.', 'error');
      return;
    }

    showAlert('Thanks, your inquiry is received! We will contact you shortly.', 'success');
    form.reset();
  });

  function showAlert(message, type) {
    if (!alertBox) return;
    alertBox.textContent = message;
    alertBox.style.display = 'block';
    alertBox.style.color = type === 'error' ? '#b62e4b' : '#1c6f2f';
    setTimeout(() => { alertBox.style.display = 'none'; }, 5000);
  }
});