// Copy buttons on code samples
document.querySelectorAll('.code button').forEach(btn => btn.addEventListener('click', async () => {
  const code = btn.parentElement.querySelector('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    btn.textContent = 'Copied';
  } catch {
    getSelection().selectAllChildren(code); // clipboard blocked: select it instead
    btn.textContent = 'Selected';
  }
  setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
}));
