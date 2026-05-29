## 📋 Assessment Overview

**Task:** Build a Property Comparison & Smart Scoring System

---

## 🚀 The Challenge

1. Compare 2-3 properties side-by-side
2. See intelligent scoring based on multiple factors
3. Receive personalized recommendations based on their priorities
4. Get AI-powered insights to make informed decisions

---

## 📦 What You'll Build

### **Part 1: Backend API**

Create an API endpoint that:

- Accepts multiple properties with their details
- Calculates intelligent scores for each property
- Personalizes scoring based on user priorities
- Uses OpenAI to generate insights and recommendations
- Returns structured comparison data

### **Part 2: Frontend UI**

Create a comparison interface that:

- Displays properties side-by-side
- Shows scores visually (charts, progress bars)
- Allows users to adjust priority weights
- Updates scores in real-time
- Displays AI-generated insights
- Highlights the recommended property

---

## 📋 Detailed Requirements

### **Backend Requirements**

**Endpoint:** `POST /api/properties/compare`

**Input Schema:**

```json
{
  "properties": [
    {
      "id": "prop1",
      "price": 450000,
      "sqft": 2000,
      "bedrooms": 3,
      "bathrooms": 2,
      "location": "Downtown",
      "yearBuilt": 2015,
      "condition": "Good",
      "features": ["Garage", "Backyard", "Modern Kitchen"]
    },
    {
      "id": "prop2",
      "price": 425000,
      "sqft": 1800,
      "bedrooms": 3,
      "bathrooms": 2,
      "location": "Suburbs",
      "yearBuilt": 2010,
      "condition": "Excellent",
      "features": ["Pool", "Large Lot", "Updated"]
    }
  ],
  "userPreferences": {
    "budget": 500000,
    "priorities": {
      "price": 8,
      "location": 9,
      "size": 7,
      "condition": 6
    }
  }
}
```

**Expected Output Schema:**

```json
{
  "comparison": {
    "properties": [
      {
        "id": "prop1",
        "scores": {
          "overall": 8.2,
          "value": 7.5,
          "location": 9.0,
          "size": 8.0,
          "condition": 7.0
        },
        "pricePerSqFt": 225,
        "strengths": ["Prime location", "Modern construction"],
        "weaknesses": ["Higher price", "Smaller lot"],
        "recommendation": "CONSIDER"
      },
      {
        "id": "prop2",
        "scores": {
          "overall": 7.8,
          "value": 8.5,
          "location": 6.0,
          "size": 7.0,
          "condition": 9.0
        },
        "pricePerSqFt": 236,
        "strengths": ["Better value", "Excellent condition"],
        "weaknesses": ["Suburban location"],
        "recommendation": "BUY"
      }
    ],
    "winner": {
      "propertyId": "prop2",
      "reason": "Best overall value with excellent condition",
      "confidence": 0.82
    },
    "aiInsight": "Property 2 offers better value for money..."
  }
}
```

**Backend Must-Haves:**

1. ✅ Multi-factor scoring algorithm
2. ✅ Personalized scoring based on user priorities
3. ✅ OpenAI integration for insights
4. ✅ Value calculations (price per sqft, etc.)
5. ✅ Winner determination with confidence score
6. ✅ Input validation and error handling
7. ✅ Clean, documented code

---

### **Frontend Requirements**

**UI Components:**

1. **Priority Adjustment Panel**
   - Sliders for each priority (Price, Location, Size, Condition)
   - Real-time score updates
   - Visual feedback

2. **Property Comparison Cards**
   - Side-by-side layout
   - Key metrics display
   - Score visualization (progress bars/charts)
   - Strengths/weaknesses lists
   - Recommendation badge

3. **Winner Highlight**
   - Clear visual indicator
   - Confidence percentage
   - Reasoning display

4. **AI Insight Section**
   - Prominent display of AI-generated insight
   - Easy to read format

**Frontend Must-Haves:**

1. ✅ Responsive design (mobile + desktop)
2. ✅ Clean, professional UI
3. ✅ Interactive priority adjustment
4. ✅ Real-time score updates
5. ✅ Visual score indicators
6. ✅ Clear winner indication
7. ✅ Loading states and error handling

---

## 🛠️ Technical Stack

- **Backend:** Node.js + Express.js
- **Frontend:** React (with Vite or Create React App)
- **AI:** OpenAI API (GPT-3.5-turbo or GPT-4)
- **Styling:** Your choice (Tailwind CSS, Material-UI, CSS Modules, etc.)

**You may use:**

- TypeScript (bonus points)
- State management libraries (Redux, Zustand, etc.)
- Chart libraries (Chart.js, Recharts, etc.)
- Any other libraries you find helpful

---

## 📁 Project Structure

Your submission should follow this structure:

```
real-estate-comparison/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── comparisonController.js
│   │   ├── services/
│   │   │   ├── scoringService.js
│   │   │   └── aiService.js
│   │   ├── routes/
│   │   │   └── comparisonRoutes.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PropertyCard.jsx
│   │   │   ├── PrioritySlider.jsx
│   │   │   └── ComparisonView.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   └── App.jsx
│   ├── package.json
│   └── README.md
└── README.md (main documentation)
```

---

## 🎯 Scoring Algorithm Guidelines

Your scoring algorithm should consider:

### **1. Value Score (Price vs. Features)**

- Price per square foot
- Features vs. price ratio
- Condition vs. price
- Age vs. price

### **2. Location Score**

- Neighborhood quality (you can use mock data)
- Proximity to amenities
- Location desirability

### **3. Size Score**

- Total square footage
- Number of bedrooms/bathrooms
- Lot size (if applicable)

### **4. Condition Score**

- Overall condition rating
- Year built (newer = better)
- Recent updates/renovations

### **5. Overall Score**

- Weighted average based on user priorities
- Normalized to 0-10 scale
- Should reflect true value proposition

**Example Calculation:**

```javascript
overallScore =
  (valueScore * priorities.price +
    locationScore * priorities.location +
    sizeScore * priorities.size +
    conditionScore * priorities.condition) /
  (priorities.price +
    priorities.location +
    priorities.size +
    priorities.condition);
```

---

## 🤖 AI Integration Guidelines

### **OpenAI Prompt Structure**

Your AI prompt should:

1. Provide property details
2. Include calculated scores
3. Ask for comparative analysis
4. Request actionable recommendation

**Example Prompt:**

```
You are a real estate expert analyzing properties for a buyer.

Property 1:
- Price: $450,000
- Size: 2000 sqft
- Location: Downtown
- Condition: Good
- Overall Score: 8.2/10

Property 2:
- Price: $425,000
- Size: 1800 sqft
- Location: Suburbs
- Condition: Excellent
- Overall Score: 7.8/10

User Priorities: Location (9/10), Price (8/10)

Provide a brief (2-3 sentences) recommendation on which property offers better value and why. Be specific and actionable.
```

---

## 📝 Deliverables

- Brief explanation of your approach with the document
- API documentation (Postman collection, Swagger)
- Design mockups or wireframes
- Short video walkthrough showing the implementation result
- Project source code with frontend and backend (Optional)
