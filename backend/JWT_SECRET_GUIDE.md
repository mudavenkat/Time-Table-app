# JWT Secret Key Guide

## What is a JWT Secret Key?

A JWT (JSON Web Token) secret key is used to **sign** and **verify** JWT tokens. It ensures that:
- Tokens haven't been tampered with
- Tokens were issued by your server
- Only your server can verify the tokens

## How to Generate a JWT Secret Key

### Method 1: Using Node.js (Recommended)
```bash
# In the backend directory
node generate-secret.js
```

### Method 2: Using Online Tools
- [RandomKeygen](https://randomkeygen.com/)
- [UUID Generator](https://www.uuidgenerator.net/)
- [Generate Random String](https://randomstringgenerator.org/)

### Method 3: Manual Generation
```bash
# In terminal (Node.js)
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Or in browser console
crypto.getRandomValues(new Uint8Array(64)).join('')
```

## Current Generated Keys

Here are some secure keys you can use:

```
e58b0b23885c21fcaad65ddfda5a4a176eafb2d01dd35649b2bb41c98ad1a4737a8044c31f45530316bf480c8c8d41777183ab5129f046135cf0902f2208a214
```

## How to Use in Your Project

### 1. Update Backend `.env` File

Open `backend/.env` and replace the JWT_SECRET:

```env
JWT_SECRET=e58b0b23885c21fcaad65ddfda5a4a176eafb2d01dd35649b2bb41c98ad1a4737a8044c31f45530316bf480c8c8d41777183ab5129f046135cf0902f2208a214
```

### 2. Restart Your Backend Server

```bash
# Stop the server (Ctrl+C)
# Then restart
npm run dev
```

## Security Best Practices

### ✅ DO:
- Use a long, random secret (64+ bytes recommended)
- Keep the secret in environment variables (`.env` file)
- Use different secrets for development and production
- Never commit secrets to version control
- Rotate secrets periodically in production

### ❌ DON'T:
- Use simple strings like "mysecret" or "123456"
- Hardcode secrets in your source code
- Commit `.env` files to Git
- Share secrets publicly
- Use the same secret for multiple environments

## For Production

When deploying to production:

1. Generate a new, unique secret:
```bash
node generate-secret.js
```

2. Set it as an environment variable on your hosting platform:
- **Heroku**: `heroku config:set JWT_SECRET=your-secret`
- **Railway**: Add in project settings → Variables
- **Render**: Add in Environment Variables section

3. Keep it secret and secure!

## Troubleshooting

### "Invalid Token" Error
- Make sure the JWT_SECRET in `.env` matches the one used to sign tokens
- Check for typos in the secret
- Restart the server after changing the secret

### "Authentication Failed"
- Verify the secret is set in `.env`
- Check server logs for JWT errors
- Ensure the secret hasn't been changed after tokens were issued

## Current Configuration

Your backend uses JWT authentication with these settings:
- **Secret Location**: `backend/.env` → `JWT_SECRET`
- **Token Expiry**: 7 days (configurable in `.env` → `JWT_EXPIRE`)
- **Algorithm**: HS256 (default with JWT)

## Quick Test

After setting your JWT_SECRET:

1. Restart backend: `npm run dev` in backend folder
2. Login through frontend: `http://localhost:5173/admin/login`
3. Check browser developer tools → Network tab → Headers
4. Verify the Authorization header contains a Bearer token

If authentication works, your JWT_SECRET is configured correctly! ✅

