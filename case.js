document.addEventListener('DOMContentLoaded', async () => {
  const caseContainer = document.getElementById('case-container');
  const params = new URLSearchParams(window.location.search);
  const casePath = params.get('case');
  const isEncrypted = params.get('encrypted') === 'true';

  if (isEncrypted) {
    const password = sessionStorage.getItem('password');
    if (!password) {
      caseContainer.innerHTML = '<p>No password provided. Please go back and enter a password.</p>';
      return;
    }

    try {
      const response = await fetch(casePath);
      const encryptedContent = await response.text();
      const decrypted = CryptoJS.AES.decrypt(encryptedContent, password);
      const decryptedContent = decrypted.toString(CryptoJS.enc.Utf8);

      if (decryptedContent) {
        caseContainer.innerHTML = decryptedContent;
      } else {
        caseContainer.innerHTML = '<p>Invalid password. Please go back and try again.</p>';
      }
    } catch (error) {
      caseContainer.innerHTML = `<p>Error decrypting case: ${error.message}</p>`;
    }
  } else {
    const response = await fetch(casePath);
    const content = await response.text();
    caseContainer.innerHTML = content;
  }
});
