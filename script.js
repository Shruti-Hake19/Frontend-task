const options = document.querySelectorAll('.bundle-option');

options.forEach(option => {
  const radio = option.querySelector('input[type="radio"]');
  const dropdown = option.querySelector('.dropdown');

  radio.addEventListener('change', () => {
    options.forEach(o => {
      o.classList.remove('active');
      o.querySelector('.dropdown').classList.add('hidden');
    });
    option.classList.add('active');
    dropdown.classList.remove('hidden');
  });
});