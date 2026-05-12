const forge = require('node-forge');

const publicKeyPem = `-----BEGIN PUBLIC KEY-----
MFwwDQYJKoZIhvcNAQEBBQADSwAwSAJBANyotBECMF9jwfwuFLjcS/u075Ey4grB
y84j1TJ+sd/onQVPfAp//VLX9BeCJ405YrzXk9WkIt2JWfO2D/dT94MCAwEAAQ==
-----END PUBLIC KEY-----`;

const privateKeyPem = `-----BEGIN RSA PRIVATE KEY-----
MIIBOwIBAAJBANyotBECMF9jwfwuFLjcS/u075Ey4grBy84j1TJ+sd/onQVPfAp/
/VLX9BeCJ405YrzXk9WkIt2JWfO2D/dT94MCAwEAAQJABi/OuKlcjNghsL3kA9jd
YoXMr8AC+XU8jx+PEzbdKt9v7v6e7e64tyTJlC9jA90b+nugbHGSUEaAt7gpkNIz
GQIhAPKPTQwvqKnDG8xYvFF6DYEdntHORANkW2oEm36pLlEpAiEA6OK9sXeOBgx+
0tVqw00uRZIuQJdLHpbPerwy+n50PMsCIQDfAq/lF2BsDK3fOGqUQrJt1qzx20If
GEMP+4J3dtbV2QIgOROJJjuE5VqeopGHrwH1ezuOdmoeEQspIo2JePcRCe0CIQCE
Jk+XZiWLXBpGopDp7r7zCHgBBCUOF4atMUfaseWgkA==
-----END RSA PRIVATE KEY-----`;

function decryptPwd(txt) {
  try {
    const privateKey = forge.pki.privateKeyFromPem(privateKeyPem);
    const buffer = forge.util.decode64(txt);
    const decrypted = privateKey.decrypt(buffer);
    return decrypted;
  } catch (error) {
    throw new Error('Error during decryption (probably incorrect key). Original error: ' + error.message);
  }
}

function encrypt(txt) {
  const publicKey = forge.pki.publicKeyFromPem(publicKeyPem);
  const encrypted = publicKey.encrypt(txt);
  return forge.util.encode64(encrypted);
}

module.exports = {
  encrypt,
  decryptPwd
};