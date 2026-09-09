# API Integration Setup Guide

## Installation

First, install the required dependency:

```bash
npm install nodemailer
npm install --save-dev @types/nodemailer
```

## Setup Instructions

### 1. **GitHub API Setup** (Optional but Recommended)

#### Get GitHub Token:

1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `public_repo`, `read:user`
4. Copy the token

#### Update `.env.local`:

```env
GITHUB_TOKEN=ghp_your_token_here
```

### 2. **Gmail SMTP Setup** (For Contact Form)

#### Enable Gmail App Password:

1. Go to https://myaccount.google.com/apppasswords
2. Select "Mail" and "Windows (or your OS)"
3. Google generates a 16-character password
4. Copy it (without spaces)

#### Update `.env.local`:

```env
SMTP_USER=your-gmail@gmail.com
SMTP_PASSWORD=xxxx xxxx xxxx xxxx
CONTACT_EMAIL=your-gmail@gmail.com
```

#### Note:

- You must have 2-Factor Authentication enabled on your Google account
- The password is 16 characters with spaces - remove the spaces in the env variable

### 3. **Create `.env.local` file**

Copy from `.env.example` and fill in your values:

```bash
cp .env.example .env.local
# Then edit .env.local with your actual credentials
```

### 4. **Test the Setup**

#### Test Contact Form:

1. Go to http://localhost:3000/contact
2. Fill out the form
3. Click "Send Message"
4. Check your email for the confirmation

#### Test GitHub Integration:

1. Go to http://localhost:3000/projects
2. You should see your GitHub repos loading
3. Loading indicator appears while fetching

## Features Implemented

### Contact Form API

- ✅ Form validation (name, email, message)
- ✅ Sends email to your inbox
- ✅ Sends confirmation email to sender
- ✅ Beautiful HTML email template
- ✅ Error handling with user-friendly messages
- ✅ Loading state with disabled button

### GitHub Integration

- ✅ Fetches your latest 10 repos
- ✅ Displays repo details (language, description, stars)
- ✅ Shows repo topics as tags
- ✅ Links to GitHub and live site (if homepage set)
- ✅ Caches results for 1 hour
- ✅ Fallback to hardcoded projects if API fails
- ✅ Loading and error states

## Troubleshooting

### Gmail says "Less secure apps" error:

- Use App Password method (not your regular password)
- Ensure 2FA is enabled on Google account

### GitHub API rate limit error:

- Add GITHUB_TOKEN to increase limit from 60 to 5000 requests/hour
- Without token: public endpoints work but with lower limits

### Contact form not sending:

1. Check SMTP credentials in `.env.local`
2. Verify Gmail App Password is correct (no spaces)
3. Check console for error messages
4. Ensure email is enabled for "Less secure apps" or using App Password

### Projects page shows error:

1. Check GITHUB_TOKEN is valid
2. Ensure username is correct: `ChanSeyhakk`
3. Check console network tab for API response

## Environment Variables Reference

```env
# Required for GitHub repos integration
GITHUB_TOKEN=ghp_xxxxx

# Required for contact form
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=xxxx xxxx xxxx xxxx
CONTACT_EMAIL=your-email@gmail.com

# Optional
NEXT_PUBLIC_GA_ID=UA-xxxxx
NEXT_PUBLIC_OPENWEATHER_API_KEY=xxxxx
```

## Next Steps

1. Set up both APIs following the instructions above
2. Test locally: `npm run dev`
3. Deploy to Vercel and add environment variables there
4. Monitor email delivery and GitHub API usage

## Support

- [GitHub API Docs](https://docs.github.com/en/rest)
- [Nodemailer Docs](https://nodemailer.com/)
- [Gmail App Passwords](https://support.google.com/accounts/answer/185833)
