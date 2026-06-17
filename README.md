# Prescription AI

An AI-powered medical prescription analyzer that helps patients understand doctor's prescriptions. It extracts medicine details, explains their purpose, provides verified medical information (side effects, usage), and supports multiple languages.

## 🌟 Features

- **Advanced OCR**: Capable of reading highly illegible handwritten prescriptions as well as printed ones using Google Gemini's state-of-the-art Vision capabilities.
- **Pure Gemini Architecture**: The entire intelligence layer runs exclusively on Google Gemini (`gemini-2.5-flash`), guaranteeing extremely fast OCR, deep medical reasoning, high-confidence results, and seamless translation.
- **Patient-Friendly Explanations**: Converts complex medical jargon into easy-to-understand language.
- **Multi-Language Support**: Translates analysis reports into Kannada, Hindi, Tamil, and Telugu.
- **PDF Export**: Generates professional PDF reports of the prescription analysis to keep or share.
- **Privacy-First**: No database. All file processing happens entirely in-memory during the request.

## 🏗️ Architecture

- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS, Shadcn UI
- **Backend**: Next.js API Routes
- **AI Core**: Google Gemini (`@google/genai`) 

## 🚀 Installation & Running Locally

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd prescription-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up Environment Variables**:
   Create a `.env.local` file and configure your Gemini API key.
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build Commands

- **Development**: `npm run dev`
- **Build**: `npm run build`
- **Start Production Server**: `npm run start`
- **Lint**: `npm run lint`

## 🌍 Environment Variables

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Your Google Gemini API key for all Vision, Research, and Translation features. |

## 🚀 Deployment

The project is configured for seamless deployment on [Vercel](https://vercel.com).
1. Push your code to a GitHub repository.
2. Import the project in Vercel.
3. Add the required `GEMINI_API_KEY` in the Vercel dashboard.
4. Deploy!

## ⚠️ Troubleshooting

- **API Errors / 500 Responses**: Ensure your `GEMINI_API_KEY` is valid and has sufficient quota.
- **Poor OCR Results**: Make sure the uploaded image is well-lit and not blurry. The AI will reject images with extremely low confidence scores (< 70%).
- **PDF Generation Fails**: This usually happens if cross-origin images are blocked. The app uses `html2canvas` with `useCORS: true`. Ensure your images allow CORS.

## 📸 Screenshots

*(Add screenshots of the landing page, upload flow, and results view here)*
