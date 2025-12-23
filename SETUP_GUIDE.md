# 🚀 Quick Setup Guide

This guide will help you get the AI Trip Planner up and running in minutes.

## Prerequisites Checklist

Before you begin, make sure you have:

- [ ] **Node.js** installed (v16 or higher)
  - Check: Run `node --version` in terminal
  - Download from: https://nodejs.org/

- [ ] **npm** installed (comes with Node.js)
  - Check: Run `npm --version` in terminal

- [ ] **OpenAI Account** with API access
  - Sign up at: https://platform.openai.com/

- [ ] **OpenAI API Key** with available credits
  - Get key from: https://platform.openai.com/api-keys

## Step-by-Step Setup

### Step 1: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

This will install all required packages. It may take 2-3 minutes.

**Expected output**: You should see a progress bar and "added XXX packages" message.

### Step 2: Configure Environment Variables

1. **Copy the example environment file**:
   ```bash
   # Windows (PowerShell)
   copy .env.example .env
   
   # Windows (Command Prompt)
   copy .env.example .env
   
   # Mac/Linux
   cp .env.example .env
   ```

2. **Open the `.env` file** in your text editor

3. **Add your OpenAI API key**:
   ```
   OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxx
   PORT=3001
   ```

   Replace `sk-proj-xxxxxxxxxxxxxxxxxxxxx` with your actual API key.

### Step 3: Get Your OpenAI API Key

If you don't have an API key yet:

1. Go to https://platform.openai.com/
2. Sign up or log in
3. Click on your profile (top right) → "API keys"
4. Click "Create new secret key"
5. Copy the key (you won't be able to see it again!)
6. Paste it into your `.env` file

**Important**: 
- Keep your API key secret
- Never commit the `.env` file to version control
- Make sure you have credits in your OpenAI account

### Step 4: Start the Application

Run the development server:

```bash
npm run dev
```

**Expected output**:
```
🚀 AI Trip Planner server running on http://localhost:3001
📝 API endpoints available at http://localhost:3001/api

VITE v5.0.8  ready in 1234 ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### Step 5: Open in Browser

1. Open your web browser
2. Navigate to: **http://localhost:3000**
3. You should see the AI Trip Planner homepage!

## Verify Installation

### Test 1: Homepage Loads
- [ ] Homepage displays with "AI Trip Planner" header
- [ ] Input form is visible
- [ ] Example prompts are shown

### Test 2: API Connection
- [ ] Open browser console (F12)
- [ ] Check for any error messages
- [ ] No "API key not set" warnings

### Test 3: Generate Test Itinerary
- [ ] Enter a simple prompt: "3-day trip to Paris, budget $1500"
- [ ] Click "Generate Itinerary"
- [ ] Wait 10-30 seconds
- [ ] Itinerary should appear with detailed day-by-day plan

## Common Setup Issues

### Issue 1: "npm: command not found"
**Solution**: Install Node.js from https://nodejs.org/

### Issue 2: "OPENAI_API_KEY not set"
**Solution**: 
1. Make sure `.env` file exists in project root
2. Verify API key is correctly formatted
3. Restart the server after adding the key

### Issue 3: "Port 3000 already in use"
**Solution**: 
- Close other applications using port 3000
- Or change port in `vite.config.js`

### Issue 4: "Failed to generate itinerary"
**Possible causes**:
1. Invalid API key → Check key in `.env`
2. No API credits → Add credits at https://platform.openai.com/account/billing
3. Network issues → Check internet connection
4. Rate limit exceeded → Wait a few minutes

### Issue 5: Dependencies installation fails
**Solution**:
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

## Optional: Configure Additional APIs

### Weather API (Optional)

For real-time weather data:

1. Sign up at: https://openweathermap.org/api
2. Get free API key
3. Add to `.env`:
   ```
   WEATHER_API_KEY=your_weather_api_key_here
   ```

### Exchange Rate API (Optional)

Currency conversion is already enabled using a free API (exchangerate-api.com) - no configuration needed!

## Development Tips

### Running Backend Only
```bash
npm run server
```

### Running Frontend Only
```bash
npm run client
```

### Building for Production
```bash
npm run build
npm run preview
```

### Checking API Health
Open in browser: http://localhost:3001/api/health

Expected response:
```json
{
  "status": "ok",
  "message": "AI Trip Planner API is running"
}
```

## Next Steps

Once setup is complete:

1. **Read the README.md** for detailed feature documentation
2. **Try example prompts** to see different itinerary styles
3. **Experiment with the chat assistant** for trip questions
4. **Test budget optimization** with different target budgets
5. **Explore all tabs**: Itinerary, Budget, Packing List, Tips

## Getting Help

If you encounter issues:

1. Check this guide's "Common Setup Issues" section
2. Review error messages in terminal and browser console
3. Verify all prerequisites are met
4. Ensure `.env` file is properly configured
5. Check OpenAI API status: https://status.openai.com/

## Success Checklist

Your setup is complete when:

- [ ] Application runs without errors
- [ ] Homepage loads at http://localhost:3000
- [ ] Backend API responds at http://localhost:3001
- [ ] You can generate a test itinerary
- [ ] Chat assistant responds to messages
- [ ] No console errors in browser

---

**🎉 Congratulations! You're ready to start planning amazing trips with AI!**

Happy travels! ✈️🌍
