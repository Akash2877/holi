document.addEventListener('DOMContentLoaded', () => {
  const enterBtn = document.getElementById('enter-btn');
  const landingSection = document.getElementById('landing-section');
  const mainSection = document.getElementById('main-section');

  // Surprise Button
  const surpriseBtn = document.getElementById('surprise-btn');
  const surprisePopup = document.getElementById('surprise-popup');
  const fullColorBurst = document.getElementById('full-color-burst');

  // Enter Button Logic
  enterBtn.addEventListener('click', () => {
    // Hide Landing
    landingSection.style.opacity = '0';
    setTimeout(() => {
      landingSection.classList.add('hidden');
      landingSection.style.display = 'none';

      // Show Main Section
      mainSection.classList.remove('hidden');
      mainSection.style.display = 'flex';

      // trigger fade in
      setTimeout(() => {
        mainSection.style.opacity = '1';
      }, 50);

    }, 1000);
  });

  // Surprise Button Logic
  if (surpriseBtn && surprisePopup) {
    surpriseBtn.addEventListener('click', () => {
      // 1. Show flash background first (overlay smooth white flash or soft burst cover surface)
      fullColorBurst.style.display = 'block';
      fullColorBurst.classList.remove('hidden');

      // 2. Hide original button
      surpriseBtn.style.display = 'none';

      // 3. Reveal popup right away so bubbles start bursting!
      setTimeout(() => {
        surprisePopup.classList.remove('hidden');
      }, 100);
    });
  }

});
