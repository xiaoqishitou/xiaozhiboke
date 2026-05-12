
const NodeRSA = require('node-rsa');

const publicKey = `-----BEGIN PUBLIC KEY-----
MFwwDQYJKoZIhvcNAQEBBQADSwAwSAJBANyotBECMF9jwfwuFLjcS/u075Ey4grB
y84j1TJ+sd/onQVPfAp//VLX9BeCJ405YrzXk9WkIt2JWfO2D/dT94MCAwEAAQ==
-----END PUBLIC KEY-----`;

const privateKey = `-----BEGIN RSA PRIVATE KEY-----
MIIBOwIBAAJBANyotBECMF9jwfwuFLjcS/u075Ey4grBy84j1TJ+sd/onQVPfAp/
/VLX9BeCJ405YrzXk9WkIt2JWfO2D/dT94MCAwEAAQJABi/OuKlcjNghsL3kA9jd
YoXMr8AC+XU8jx+PEzbdKt9v7v6e7e64tyTJlC9jA90b+nugbHGSUEaAt7gpkNIz
GQIhAPKPTQwvqKnDG8xYvFF6DYEdntHORANkW2oEm36pLlEpAiEA6OK9sXeOBgx+
0tVqw00uRZIuQJdLHpbPerwy+n50PMsCIQDfAq/lF2BsDK3fOGqUQrJt1qzx20If
GEMP+4J3dtbV2QIgOROJJjuE5VqeopGHrwH1ezuOdmoeEQspIo2JePcRCe0CIQCE
Jk+XZiWLXBpGopDp7r7zCHgBBCUOF4atMUfaseWgkA==
-----END RSA PRIVATE KEY-----`;

// 要加密的密码
const password = '123456';

// 使用公钥加密
const encrypt = new NodeRSA(publicKey);
encrypt.setOptions({ encryptionScheme: 'pkcs1' });
const encrypted = encrypt.encrypt(password, 'base64');

console.log('加密后的密码:', encrypted);

// 使用私钥解密验证
const decrypt = new NodeRSA(privateKey);
decrypt.setOptions({ encryptionScheme: 'pkcs1' });
const decrypted = decrypt.decrypt(encrypted, 'utf8');

console.log('解密验证:', decrypted);

if (decrypted === password) {
    console.log('✅ 加密解密验证成功');
    console.log('加密后的密码:', encrypted);
} else {
    console.log('❌ 加密解密验证失败');
}
