# Deployment Configuration

## Vercel (Frontend)
1. Connect GitHub repository to Vercel
2. Set root directory to `frontend/`
3. Build command: `npm run build`
4. Output directory: `build`
5. Environment variables:
   - `VITE_API_BASE_URL`
   - `VITE_RAZORPAY_KEY_ID`

## Render (Backend)
1. Connect GitHub repository to Render
2. Build command: `pip install -r requirements.txt`
3. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Environment variables:
   - `DATABASE_URL`
   - `SECRET_KEY`
   - `OPENAI_API_KEY`
   - `RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`

## Database
- Use Render Managed PostgreSQL or Railway
- Run database migrations after deployment
