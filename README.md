# RealEstateAI Project Overview

## 📋 Current Project State

This document provides a comprehensive overview of the existing codebase to help you understand the project structure before implementing the Property Comparison feature.

---

## 🎯 Project Mission

This is an AI-powered real estate assistant platform designed to help users answer one critical question: **"Is this property truly worth it?"**

The platform combines artificial intelligence, market data, and user preferences to provide intelligent property evaluations and recommendations.

---

## 🏗️ Project Architecture

### **Tech Stack**

**Frontend:**

- React 18.2.0 with Vite
- React Router DOM for navigation
- Tailwind CSS + DaisyUI for styling
- Lottie React for animations
- React Hook Form for form handling
- React Hot Toast for notifications

**Backend:**

- Node.js with Express.js
- MongoDB (local database)
- OpenAI API v4 (GPT-3.5-turbo, DALL-E-2)
- Morgan for logging
- CORS enabled

**Development:**

- Workspaces setup (monorepo structure)
- Concurrently for running both servers
- Nodemon for backend hot reload
- Vite for frontend hot reload

---

## 📁 Project Structure

```
real-estate-ai/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── api/
│   │   │   └── ai.js               # OpenAI API integration
│   │   ├── components/
│   │   │   ├── navbar/             # Navigation bar
│   │   │   ├── footer/             # Footer component
│   │   │   ├── features/           # Features section
│   │   │   ├── testimonial/        # Testimonials carousel
│   │   │   ├── blog/               # Blog components
│   │   │   ├── agents/             # Real estate agents
│   │   │   ├── dashboard/          # User dashboard
│   │   │   │   ├── propertyForm/   # Property valuation form
│   │   │   │   ├── dashboardHeader/
│   │   │   │   └── dashboardFooter/
│   │   │   └── ...
│   │   ├── pages/                  # Page components
│   │   ├── App.jsx                 # Main app component
│   │   └── main.jsx                # Entry point
│   ├── public/
│   │   ├── agentsData.json         # Mock agent data
│   │   ├── blogsData.json          # Mock blog data
│   │   └── assets/                 # Images and static files
│   ├── package.json
│   └── .env.local                  # Frontend environment variables
│
├── server/                          # Backend Node.js application
│   ├── controllers/
│   │   ├── openAiControllers.js    # OpenAI API logic
│   │   └── propertiesControllers.js # Property CRUD operations
│   ├── routes/
│   │   ├── openAiRoutes.js         # OpenAI endpoints
│   │   └── propertiesRoutes.js     # Property endpoints
│   ├── mongodb/
│   │   └── mongodb.config.js       # Database configuration
│   ├── index.js                    # Server entry point
│   ├── package.json
│   └── .env                        # Backend environment variables
│
└── package.json                    # Root workspace configuration
```

---

## 🔌 Existing API Endpoints

### **OpenAI Routes** (`/openai`)

#### 1. Generate Text

```
POST /openai/generateText
Body: { "prompt": "Your prompt here" }
Response: { "success": true, "data": "Generated text..." }
```

#### 2. Generate Image

```
POST /openai/generateImage
Body: { "prompt": "Image description", "size": "small|medium|large" }
Response: { "success": true, "imageUrl": "https://..." }
```

#### 3. Generate Text and Image (Property Valuation)

```
POST /openai/generateTextAndImage
Body: { "prompt": "Property details", "size": "small|medium|large" }
Response: {
  "success": true,
  "valuationCost": "💰 $450,000",
  "createdText": "Detailed property analysis...",
  "imageUrl": "https://..."
}
```

#### 4. Generate Social Media Poster

```
POST /openai/generateSocialMediaPoster
Body: { "features": "Property features", "image": "imageUrl" }
Response: { "success": true, "data": "JSX code for poster..." }
```

### **Properties Routes** (`/properties`)

The properties routes handle CRUD operations for property listings stored in MongoDB.

---

## 🎨 Current Features

### **1. Property Valuation Tool**

- Users input property details (location, size, bedrooms, etc.)
- AI generates property valuation with cost estimate
- AI creates property description and analysis
- Generates realistic property image using DALL-E-2
- Displays results in a formatted dashboard

### **2. Landing Page**

- Hero section with call-to-action
- Features showcase
- Testimonials carousel (manual navigation)
- Blog section
- Real estate agents showcase

### **3. Navigation**

- Responsive navbar with modern branding
- Routes: Home, Properties, Agents, Blog
- Mobile-friendly menu

### **4. Dashboard**

- Property valuation form
- Results display with AI-generated content
- Social media poster generator
- Export functionality

### **5. Database Integration**

- MongoDB for storing property listings
- MongoDB instance
- Connection configured for `mongodb://localhost:27017/real-estate-ai`

---

## 🔧 Environment Setup

### **Required Environment Variables**

**Backend** (`.env` in `/server`):

```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
MONGO_URI=mongodb://localhost:27017/real-estate-ai
imageAPIKey=your_imgbb_api_key_here
```

**Frontend** (`.env.local` in `/client`):

```env
VITE_API_URL=http://localhost:5000
```

---

## 🚀 Running the Project

### **Option 1: Run Everything (Recommended)**

```bash
# From root directory
npm install          # Install all dependencies
npm start           # Run both frontend and backend
```

### **Option 2: Run Separately**

```bash
# Terminal 1 - Frontend
cd client
npm install
npm run dev         # Runs on http://localhost:5173

# Terminal 2 - Backend
cd server
npm install
npm run dev         # Runs on http://localhost:5000
```

### **Prerequisites**

- Node.js (v16 or higher)
- MongoDB installed and running locally
- OpenAI API key
- ImgBB API key (for image hosting)

---

## 📦 Key Dependencies

### **Frontend**

- `react` & `react-dom` - UI framework
- `react-router-dom` - Routing
- `tailwindcss` & `daisyui` - Styling
- `react-hook-form` - Form management
- `react-hot-toast` - Notifications
- `lottie-react` - Animations
- `axios` - HTTP client (via api/ai.js)

### **Backend**

- `express` - Web framework
- `mongodb` - Database driver
- `openai` (v4.73.0) - OpenAI API client
- `cors` - Cross-origin requests
- `dotenv` - Environment variables
- `morgan` - HTTP logging
- `sharp` - Image processing
- `imgbb-uploader` - Image hosting

---

## 🎯 Code Style & Conventions

### **Backend**

- **Module System:** CommonJS (`require`/`module.exports`)
- **Async/Await:** Used for all async operations
- **Error Handling:** Try-catch blocks with proper error responses
- **Response Format:** `{ success: boolean, data/error: any }`
- **Route Structure:** Controller → Route → Index

### **Frontend**

- **Module System:** ES6 (`import`/`export`)
- **Component Style:** Functional components with hooks
- **Styling:** Tailwind CSS utility classes
- **State Management:** React hooks (useState, useEffect)
- **File Naming:** PascalCase for components, camelCase for utilities

---

## 🔍 Important Implementation Details

### **1. OpenAI Integration**

- Uses OpenAI API v4 (latest)
- Model: `gpt-3.5-turbo` for text generation
- Model: `dall-e-2` for image generation
- Chat Completions API (not legacy Completions)
- Proper error handling for API failures

### **2. Image Processing**

- DALL-E generates PNG images
- Sharp converts PNG to JPEG
- ImgBB hosts the final image
- Returns public URL for display

### **3. Database**

- MongoDB database
- Database name: `real-estate-ai`
- Must start MongoDB service before running: `net start MongoDB`

### **4. CORS Configuration**

- Backend allows all origins (development mode)
- Frontend makes requests to `http://localhost:5000`

---

## 🎨 UI/UX Notes

### **Design System**

- **Colors:** Tailwind default palette
- **Typography:** System fonts with Tailwind classes
- **Spacing:** Consistent padding/margin using Tailwind
- **Responsive:** Mobile-first approach

### **Key Components**

- **Navbar:** Fixed top, responsive, with logo and navigation
- **Footer:** 2-column layout (logo, stay tuned)
- **Testimonials:** Manual carousel with arrow navigation and dots
- **Features:** Overlapping card design with proper margins

---

## 📝 What's NOT Implemented Yet

The following features from vision are **not yet built**:

❌ Property comparison system (your assessment task!)  
❌ Smart scoring algorithms  
❌ Personalized recommendations  
❌ Market intelligence layer  
❌ Risk detection system  
❌ Predictive analytics  
❌ Lifestyle & location intelligence  
❌ Multi-property analysis  
❌ User preference profiles  
❌ Advanced search and filtering  
❌ Property alerts and notifications  
❌ Investment analysis tools

---

## 🎯 Your Task: Property Comparison Feature

You will be adding a **new feature** to this existing codebase:

### **What You'll Build**

**Backend:**

- New route: `POST /api/properties/compare`
- New controller: `comparisonController.js`
- Scoring algorithm service
- OpenAI integration for insights

**Frontend:**

- New page/component: Property Comparison View
- Priority adjustment sliders
- Side-by-side property cards
- Score visualizations
- AI insights display

### **Integration Points**

1. **Backend:** Add new routes to `server/routes/`
2. **Backend:** Create new controllers in `server/controllers/`
3. **Frontend:** Add new components to `client/src/components/`
4. **Frontend:** Add new route in `App.jsx`
5. **Frontend:** Use existing API utility pattern from `client/src/api/ai.js`

### **Reuse Existing Patterns**

✅ Follow the OpenAI controller pattern for AI integration  
✅ Use the same error handling approach  
✅ Match the response format: `{ success, data/error }`  
✅ Use Tailwind CSS for styling (like existing components)  
✅ Follow the component structure in `client/src/components/`

---

## 🔗 Helpful File References

### **To Understand OpenAI Integration:**

- `server/controllers/openAiControllers.js`
- `client/src/api/ai.js`

### **To Understand API Structure:**

- `server/routes/openAiRoutes.js`
- `server/index.js`

### **To Understand Component Structure:**

- `client/src/components/dashboard/propertyForm/`
- `client/src/components/testimonial/Testimonial.jsx`

### **To Understand Styling:**

- `client/src/components/navbar/Navbar.jsx`
- `client/src/components/footer/Footer.jsx`

---

## ✅ Testing Your Implementation

### **Backend Testing**

```bash
# Test with curl or Postman
curl -X POST http://localhost:5000/api/properties/compare \
  -H "Content-Type: application/json" \
  -d '{"properties": [...], "userPreferences": {...}}'
```

### **Frontend Testing**

1. Navigate to your new comparison page
2. Test with 2-3 properties
3. Adjust priority sliders
4. Verify scores update
5. Check AI insights display
6. Test on mobile viewport

### **Integration Testing**

1. Verify existing features still work
2. Test property valuation tool
3. Check navigation works
4. Ensure no console errors

---

## 📞 Getting Help

### **If You Get Stuck:**

1. **Check existing code** - Similar patterns exist in the codebase
2. **Read error messages** - They usually point to the issue
3. **Test incrementally** - Build and test one piece at a time
4. **Document your approach** - Explain what you tried

### **Common Issues:**

**MongoDB Connection Error:**

```bash
# Start MongoDB service
net start MongoDB
# or
Start-Service MongoDB
```

**OpenAI API Error:**

- Check your API key in `.env`
- Verify you have credits in your OpenAI account
- Check rate limits

**CORS Error:**

- Verify backend is running on port 5000
- Check frontend is making requests to correct URL

---

**More Questions?** Refer to the main assessment REFERENCE.md and STARTER_CODE.md or reach out to the team.
