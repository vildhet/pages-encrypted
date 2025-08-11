const fs = require('fs');
const path = require('path');
const crypto = require('crypto-js');

const privateCasesDir = path.join(__dirname, 'private_cases');
const encryptedCasesDir = path.join(__dirname, 'encrypted_cases');

const password = process.argv[2];

if (!password) {
  console.error('Please provide a password.');
  process.exit(1);
}

fs.readdir(privateCasesDir, (err, files) => {
  if (err) {
    console.error('Error reading private_cases directory:', err);
    return;
  }

  files.forEach(file => {
    const filePath = path.join(privateCasesDir, file);
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const encrypted = crypto.AES.encrypt(fileContent, password).toString();
    const encryptedFilePath = path.join(encryptedCasesDir, file + '.enc');
    fs.writeFileSync(encryptedFilePath, encrypted);
    console.log(`Encrypted ${file} to ${file}.enc`);
  });
});
