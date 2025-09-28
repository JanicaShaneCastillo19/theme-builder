document.addEventListener('DOMContentLoaded', () => {
  const primary   = document.getElementById('primaryColor');
  const secondary = document.getElementById('secondaryColor');
  const bgGrad    = document.getElementById('bgGradient');
  const gFont     = document.getElementById('googleFont');
  const layout    = document.getElementById('layoutPreset');
  const radius    = document.getElementById('radius');
  const toggle    = document.getElementById('toggleDark');
  const preview   = document.getElementById('previewArea');
  const dynamicFontLink = document.getElementById('dynamicFont');

  function setVar(name, value) {
    document.documentElement.style.setProperty(name, value);
  }

  primary.addEventListener('input', () => {
    setVar('--primary', primary.value);
    if (bgGrad.value.includes('var'))
      setVar('--bg-gradient', `linear-gradient(135deg,${primary.value},${secondary.value})`);
  });

  secondary.addEventListener('input', () => {
    setVar('--secondary', secondary.value);
    if (bgGrad.value.includes('var'))
      setVar('--bg-gradient', `linear-gradient(135deg,${primary.value},${secondary.value})`);
  });

  bgGrad.addEventListener('change', e => setVar('--bg-gradient', e.target.value));
  radius.addEventListener('input', e => setVar('--radius', e.target.value + 'px'));

  gFont.addEventListener('change', e => {
    const font = e.target.value;
    dynamicFontLink.href = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g,'+')}&display=swap`;
    setVar('--font', `'${font}', sans-serif`);
  });

  layout.addEventListener('change', e => preview.className = 'preview ' + e.target.value);
  toggle.addEventListener('click', () => document.body.classList.toggle('dark'));

  // === Modal behaviour for Sample Button ===
  const sampleBtn = document.getElementById('sampleBtn');
  const modal     = document.getElementById('themeModal');
  const close     = document.getElementById('closeModal');
  const themeInfo = document.getElementById('themeInfo');

  sampleBtn.addEventListener('click', () => {
    const style = getComputedStyle(document.documentElement);
    const primary   = style.getPropertyValue('--primary').trim();
    const secondary = style.getPropertyValue('--secondary').trim();
    const font      = style.getPropertyValue('--font').trim();
    const radius    = style.getPropertyValue('--radius').trim();

    themeInfo.innerHTML = `
      <strong>Primary:</strong> ${primary}<br>
      <strong>Secondary:</strong> ${secondary}<br>
      <strong>Font:</strong> ${font}<br>
      <strong>Radius:</strong> ${radius}
    `;
    modal.style.display = 'block';
  });

  close.addEventListener('click', () => modal.style.display = 'none');
  window.addEventListener('click', e => {
    if (e.target === modal) modal.style.display = 'none';
  });
});
