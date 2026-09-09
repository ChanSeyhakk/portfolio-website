# Testing Guide - Contact Form & GitHub APIs

## Prerequisites

- `.env.local` file with credentials set up (see API_SETUP.md)
- `nodemailer` installed (`npm install nodemailer`)
- Dev server running (`npm run dev`)

---

## Testing Steps

### 1. **Start the Development Server**

```bash
cd d:\Self-Taught\Projects-Nextjs\Portfolio-Nextjs\next-learning
npm run dev
```

You should see:

```
▲ Next.js 16.3.1
- Local:        http://localhost:3000
```

---

## Test 1: Contact Form API

### Test Locally (Without Email)

#### Option A: Test via Browser

1. Open http://localhost:3000/contact
2. Fill in the form:
   - **Name:** `Test User`
   - **Email:** `test@example.com`
   - **Message:** `This is a test message from my portfolio`
3. Click "Send Message"
4. You should see a **green success message** (or red error)

#### Option B: Test via cURL

```bash
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "message": "This is a test message"
  }'
```

Expected response:

```json
{
  "success": true,
  "message": "Email sent successfully"
}
```

#### Option C: Test via Postman/Thunder Client

1. Create new POST request
2. URL: `http://localhost:3000/api/contact`
3. Headers: `Content-Type: application/json`
4. Body (JSON):

```json
{
  "name": "Sam Chanseyhak",
  "email": "your-email@gmail.com",
  "message": "This is a test message from Postman"
}
```

5. Click Send

---

### Test with Real Email (Gmail)

**Before testing, ensure:**

- ✅ `.env.local` has correct SMTP credentials
- ✅ Gmail account has 2FA enabled
- ✅ Used App Password (not regular password)
- ✅ App password has spaces removed

#### Steps:

1. Go to http://localhost:3000/contact
2. Fill form with **real email address**:
   ```
   Name: Your Name
   Email: your-real-email@gmail.com
   Message: Test message
   ```
3. Click "Send Message"
4. Wait 3-5 seconds for processing
5. **Check 3 places for emails:**
   - ✅ Your **inbox** (form submission email)
   - ✅ **Confirmation email** to sender
   - ✅ **Spam folder** (check if missing)

---

### Troubleshooting Contact Form

#### Issue: "Error sending message"

**Check 1: Verify .env.local**

```bash
# Open .env.local and verify:
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=xxxx xxxx xxxx xxxx  # 16 chars with spaces
CONTACT_EMAIL=your-email@gmail.com
```

**Check 2: View Server Logs**

- Look in terminal where `npm run dev` is running
- Look for error messages like:
  ```
  Email error: Invalid login: 535-5.7.8 Username and password not accepted
  ```

**Check 3: Gmail App Password**

- Go to https://myaccount.google.com/apppasswords
- Regenerate password
- Copy WITHOUT spaces into `.env.local`
- Restart dev server (`npm run dev`)

**Check 4: Test directly in Node**
Create a test file `test-email.js`:

```javascript
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your-email@gmail.com",
    pass: "xxxx xxxx xxxx xxxx",
  },
});

transporter.sendMail(
  {
    from: "your-email@gmail.com",
    to: "test@example.com",
    subject: "Test",
    text: "Test email",
  },
  (err, info) => {
    if (err) console.error("Error:", err.message);
    else console.log("Sent:", info.response);
  },
);
```

Then run:

```bash
node test-email.js
```

---

## Test 2: GitHub Integration

### Check if GitHub Token Works

#### Option A: Browser Test

1. Go to http://localhost:3000/projects
2. You should see:
   - Loading spinner for ~2 seconds
   - Your GitHub repos appear
   - Each repo shows: title, description, language, stars, link to GitHub
3. If error appears, check console (F12 → Console tab)

#### Option B: API Test

```bash
curl "https://api.github.com/users/ChanSeyhakk/repos" \
  -H "Authorization: Bearer YOUR_GITHUB_TOKEN"
```

Response should list repos (not 404 error)

#### Option C: Direct API Route Test

```bash
# This tests the GitHub utility directly
curl http://localhost:3000/api/github-test
```

---

### Troubleshooting GitHub Integration

#### Issue: Projects page shows "Unable to load live projects from GitHub"

**Check 1: GitHub Token**

```bash
# Verify token in .env.local
cat .env.local | grep GITHUB_TOKEN
```

**Check 2: Username**

- Ensure username is correct: `ChanSeyhakk`
- Open https://api.github.com/users/ChanSeyhakk
- Should return JSON with user info (not 404)

**Check 3: Rate Limit**
Without token: 60 requests/hour
With token: 5,000 requests/hour

Check current rate limit:

```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  https://api.github.com/rate_limit
```

**Check 4: Firewall/Network**

```bash
# Test connection to GitHub
curl -I https://api.github.com
```

Should return `200` or `403`, not timeout

**Check 5: Server Logs**
Check terminal where `npm run dev` runs for error messages like:

```
Failed to fetch GitHub repos: fetch failed (network error)
```

---

## Test 3: Full Integration Test Checklist

Run through this checklist to verify everything works:

### Contact Form ✓

- [ ] Load contact page: http://localhost:3000/contact
- [ ] Form loads without errors
- [ ] Can type in all fields
- [ ] Submit with valid data
- [ ] Success message appears
- [ ] Email received in inbox
- [ ] Confirmation email received
- [ ] Message fields cleared after submit
- [ ] Test validation (empty fields → error)
- [ ] Test invalid email → error

### GitHub Projects ✓

- [ ] Load projects page: http://localhost:3000/projects
- [ ] Spinner appears briefly
- [ ] Repos load successfully
- [ ] Can see: title, description, language, stars
- [ ] GitHub links work (click → opens GitHub)
- [ ] Live site links work (if set)
- [ ] Tags display correctly
- [ ] Grid layout responsive (mobile/desktop)
- [ ] No console errors (F12 → Console)
- [ ] Falls back to hardcoded projects if API fails

### Email Server ✓

- [ ] Confirmation email has proper formatting
- [ ] HTML renders correctly
- [ ] Links in emails are clickable
- [ ] Sender's email displayed correctly
- [ ] Response time is < 5 seconds

---

## Advanced Testing

### Test Email Queue

If emails seem stuck, check if they're being sent:

```bash
# In your project, create debug-email.js
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.log('Connection failed:', error);
  } else {
    console.log('✅ SMTP connection successful');
  }
});
```

Run:

```bash
node debug-email.js
```

### Test with Different Scenarios

1. **Test Name Validation**
   - Empty name → Should show error
   - Name with special chars → Should work

2. **Test Email Validation**
   - Invalid: `test@` → Error
   - Invalid: `@example.com` → Error
   - Valid: `test@example.com` → Success

3. **Test Message Validation**
   - Less than 10 chars → Error
   - Long message (500+ chars) → Success
   - Special HTML chars → Should encode properly

4. **Test GitHub with Public Repos**
   - Repos should show language (if set on GitHub)
   - Repos should show description
   - Should handle repos with no description

---

## Performance Testing

### Contact Form Response Time

Should take **2-5 seconds** (email sending time)

```bash
time curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","message":"test message here"}'
```

### GitHub API Response Time

Should take **1-2 seconds** (API call time)

Load projects page and check DevTools:

- F12 → Network tab
- Filter: `XHR`
- Look for API response time

---

## What to Verify in Console

Open DevTools (F12) and check **Console** tab:

### Good output:

```
✅ Projects loaded successfully
✅ Email sent successfully
```

### Bad output (errors):

```
❌ Failed to fetch GitHub repos: 401 Unauthorized
❌ Error sending email: Invalid SMTP credentials
```

---

## Email Testing Tools

Use these to test without real Gmail:

### Option 1: Ethereal Email (Free, Temporary)

```javascript
// In route.ts, replace transporter:
const nodemailer = require("nodemailer");

// Use ethereal for testing
const transporter = await nodemailer.createTestAccount();
```

### Option 2: MailHog (Local)

```bash
# Install and run locally
docker run -p 1025:1025 -p 8025:8025 mailhog/mailhog
# Then access: http://localhost:8025
```

### Option 3: SendGrid (Staging)

```bash
npm install @sendgrid/mail
```

---

## Summary

**Quick Test Sequence:**

1. `npm run dev`
2. Visit http://localhost:3000/contact
3. Fill form → Submit
4. Check email (2-5 min)
5. Visit http://localhost:3000/projects
6. Verify repos load with GitHub icon
7. Check browser console for no errors

**All tests pass when:**

- ✅ Contact form shows success message
- ✅ Email received in inbox
- ✅ Confirmation email sent
- ✅ GitHub repos load on projects page
- ✅ No errors in browser console
- ✅ No errors in server terminal
