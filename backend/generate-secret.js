const crypto = require('crypto');

// Generate a secure random secret key
const generateSecret = () => {
  // Method 1: Using crypto.randomBytes (Most Secure)
  const secret = crypto.randomBytes(64).toString('hex');
  return secret;
};

// Generate multiple lengths for different uses
console.log('🔐 JWT Secret Key Generator\n');
console.log('Generated Secrets (choose one):\n');

console.log('1. 64-byte (128 characters) - Recommended for production:');
console.log(generateSecret() + '\n');

console.log('2. 64-byte alternative:');
console.log(generateSecret() + '\n');

console.log('3. 64-byte alternative:');
console.log(generateSecret() + '\n');

console.log('📝 Instructions:');
console.log('1. Copy one of the secrets above');
console.log('2. Paste it in your backend/.env file');
console.log('3. Replace the existing JWT_SECRET value');
console.log('4. NEVER commit this secret to version control');
console.log('5. Keep it secure and do not share publicly\n');

