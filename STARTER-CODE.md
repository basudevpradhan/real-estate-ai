# Starter Code & Examples

This document provides starter code, examples, and helpful snippets to get you started quickly.

---

## 🚀 Backend Starter Code

### 1. Comparison Controller Template

```javascript
// server/controllers/comparisonController.js

const { calculateScores } = require("../services/scoringService");
const { generateAIInsight } = require("../services/aiService");

/**
 * Compare multiple properties and return intelligent recommendations
 * @route POST /api/properties/compare
 */
const compareProperties = async (req, res) => {
  try {
    const { properties, userPreferences } = req.body;

    // Validate input
    if (!properties || properties.length < 2) {
      return res.status(400).json({
        success: false,
        error: "At least 2 properties are required for comparison",
      });
    }

    // Calculate scores for each property
    const scoredProperties = properties.map((property) => {
      const scores = calculateScores(property, userPreferences);
      return {
        ...property,
        scores,
        pricePerSqFt: property.price / property.sqft,
        // Add more calculations here
      };
    });

    // Determine winner
    const winner = determineWinner(scoredProperties);

    // Generate AI insight
    const aiInsight = await generateAIInsight(
      scoredProperties,
      userPreferences,
    );

    // Return comparison results
    return res.status(200).json({
      success: true,
      comparison: {
        properties: scoredProperties,
        winner,
        aiInsight,
      },
    });
  } catch (error) {
    console.error("Comparison error:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to compare properties",
    });
  }
};

/**
 * Determine the winning property based on overall scores
 */
const determineWinner = (properties) => {
  // TODO: Implement winner logic
  const sorted = properties.sort((a, b) => b.scores.overall - a.scores.overall);
  const winner = sorted[0];

  return {
    propertyId: winner.id,
    reason: `Best overall score of ${winner.scores.overall}`,
    confidence: 0.85, // Calculate actual confidence
  };
};

module.exports = {
  compareProperties,
};
```

---

### 2. Scoring Service Template

```javascript
// server/services/scoringService.js

/**
 * Calculate comprehensive scores for a property
 */
const calculateScores = (property, userPreferences) => {
  const valueScore = calculateValueScore(property);
  const locationScore = calculateLocationScore(property);
  const sizeScore = calculateSizeScore(property);
  const conditionScore = calculateConditionScore(property);

  // Calculate weighted overall score
  const priorities = userPreferences.priorities;
  const totalWeight = Object.values(priorities).reduce(
    (sum, val) => sum + val,
    0,
  );

  const overall =
    (valueScore * priorities.price +
      locationScore * priorities.location +
      sizeScore * priorities.size +
      conditionScore * priorities.condition) /
    totalWeight;

  return {
    overall: parseFloat(overall.toFixed(1)),
    value: valueScore,
    location: locationScore,
    size: sizeScore,
    condition: conditionScore,
  };
};

/**
 * Calculate value score (price vs features)
 */
const calculateValueScore = (property) => {
  const pricePerSqFt = property.price / property.sqft;

  // Example logic - adjust based on market data
  const avgPricePerSqFt = 250; // Market average
  const deviation = (avgPricePerSqFt - pricePerSqFt) / avgPricePerSqFt;

  // Convert to 0-10 scale
  let score = 5 + deviation * 10;
  score = Math.max(0, Math.min(10, score)); // Clamp to 0-10

  // Adjust for features
  const featureBonus = property.features.length * 0.2;
  score += featureBonus;

  return parseFloat(Math.min(10, score).toFixed(1));
};

/**
 * Calculate location score
 */
const calculateLocationScore = (property) => {
  // Mock implementation - replace with real data
  const locationRatings = {
    Downtown: 9.0,
    Suburbs: 7.0,
    Urban: 8.0,
    Rural: 6.0,
  };

  return locationRatings[property.location] || 5.0;
};

/**
 * Calculate size score
 */
const calculateSizeScore = (property) => {
  const { sqft, bedrooms, bathrooms } = property;

  // Normalize square footage (assuming 1000-3000 is ideal range)
  const sqftScore = Math.min(10, sqft / 300);

  // Bedroom/bathroom ratio
  const roomScore = (bedrooms + bathrooms) / 2;

  const score = sqftScore * 0.7 + roomScore * 0.3;
  return parseFloat(Math.min(10, score).toFixed(1));
};

/**
 * Calculate condition score
 */
const calculateConditionScore = (property) => {
  const conditionRatings = {
    Excellent: 10,
    Good: 8,
    Fair: 6,
    Poor: 4,
  };

  let score = conditionRatings[property.condition] || 5;

  // Adjust for age
  const currentYear = new Date().getFullYear();
  const age = currentYear - property.yearBuilt;
  const ageDeduction = Math.min(2, age / 10);
  score -= ageDeduction;

  return parseFloat(Math.max(0, score).toFixed(1));
};

module.exports = {
  calculateScores,
};
```

---

### 3. AI Service Template

```javascript
// server/services/aiService.js

const OpenAI = require("openai").default;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate AI-powered insight for property comparison
 */
const generateAIInsight = async (properties, userPreferences) => {
  try {
    // Build context for AI
    const propertyDescriptions = properties
      .map(
        (prop, index) => `
Property ${index + 1}:
- Price: $${prop.price.toLocaleString()}
- Size: ${prop.sqft} sqft
- Location: ${prop.location}
- Condition: ${prop.condition}
- Overall Score: ${prop.scores.overall}/10
- Strengths: ${prop.strengths?.join(", ") || "N/A"}
- Weaknesses: ${prop.weaknesses?.join(", ") || "N/A"}
    `,
      )
      .join("\n");

    const prompt = `You are a real estate expert analyzing properties for a buyer.

${propertyDescriptions}

User Priorities:
- Price: ${userPreferences.priorities.price}/10
- Location: ${userPreferences.priorities.location}/10
- Size: ${userPreferences.priorities.size}/10
- Condition: ${userPreferences.priorities.condition}/10

Provide a brief (2-3 sentences) recommendation on which property offers the best value and why. Be specific, actionable, and consider the user's priorities.`;

    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 200,
      temperature: 0.7,
    });

    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error("AI generation error:", error);
    return "Unable to generate AI insight at this time.";
  }
};

module.exports = {
  generateAIInsight,
};
```

---

### 4. Routes Template

```javascript
// server/routes/comparisonRoutes.js

const express = require("express");
const { compareProperties } = require("../controllers/comparisonController");
const router = express.Router();

// POST /api/properties/compare
router.post("/compare", compareProperties);

module.exports = router;
```

---

### 5. Server Setup

```javascript
// server/index.js (add to existing)

const comparisonRoutes = require("./routes/comparisonRoutes");

// Add this route
app.use("/api/properties", comparisonRoutes);
```

---

## 🎨 Frontend Starter Code

### 1. API Service

```javascript
// client/src/services/comparisonApi.js

const API_URL = import.meta.env.VITE_REACT_API_URL || "http://localhost:5000";

export const compareProperties = async (properties, userPreferences) => {
  try {
    const response = await fetch(`${API_URL}/api/properties/compare`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        properties,
        userPreferences,
      }),
    });

    if (!response.ok) {
      throw new Error("Comparison failed");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};
```

---

### 2. Comparison Component Template

```jsx
// client/src/components/PropertyComparison.jsx

import { useState, useEffect } from "react";
import { compareProperties } from "../services/comparisonApi";
import PropertyCard from "./PropertyCard";
import PrioritySlider from "./PrioritySlider";

const PropertyComparison = () => {
  const [properties, setProperties] = useState([
    // Sample data
    {
      id: "prop1",
      price: 450000,
      sqft: 2000,
      bedrooms: 3,
      bathrooms: 2,
      location: "Downtown",
      yearBuilt: 2015,
      condition: "Good",
      features: ["Garage", "Backyard", "Modern Kitchen"],
    },
    {
      id: "prop2",
      price: 425000,
      sqft: 1800,
      bedrooms: 3,
      bathrooms: 2,
      location: "Suburbs",
      yearBuilt: 2010,
      condition: "Excellent",
      features: ["Pool", "Large Lot", "Updated"],
    },
  ]);

  const [priorities, setPriorities] = useState({
    price: 8,
    location: 9,
    size: 7,
    condition: 6,
  });

  const [comparison, setComparison] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch comparison when priorities change
  useEffect(() => {
    fetchComparison();
  }, [priorities]);

  const fetchComparison = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await compareProperties(properties, {
        budget: 500000,
        priorities,
      });

      setComparison(result.comparison);
    } catch (err) {
      setError("Failed to compare properties");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePriorityChange = (key, value) => {
    setPriorities((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  if (loading) {
    return <div className="text-center p-8">Loading comparison...</div>;
  }

  if (error) {
    return <div className="text-center p-8 text-red-600">{error}</div>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Property Comparison</h1>

      {/* Priority Sliders */}
      <div className="mb-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Adjust Your Priorities</h2>
        <div className="space-y-4">
          <PrioritySlider
            label="Price"
            value={priorities.price}
            onChange={(val) => handlePriorityChange("price", val)}
          />
          <PrioritySlider
            label="Location"
            value={priorities.location}
            onChange={(val) => handlePriorityChange("location", val)}
          />
          <PrioritySlider
            label="Size"
            value={priorities.size}
            onChange={(val) => handlePriorityChange("size", val)}
          />
          <PrioritySlider
            label="Condition"
            value={priorities.condition}
            onChange={(val) => handlePriorityChange("condition", val)}
          />
        </div>
      </div>

      {/* Property Cards */}
      {comparison && (
        <>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {comparison.properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isWinner={property.id === comparison.winner.propertyId}
              />
            ))}
          </div>

          {/* AI Insight */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 flex items-center">
              <span className="mr-2">🤖</span>
              AI Insight
            </h3>
            <p className="text-gray-700">{comparison.aiInsight}</p>
            <p className="text-sm text-gray-500 mt-2">
              Confidence: {Math.round(comparison.winner.confidence * 100)}%
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default PropertyComparison;
```

---

### 3. Property Card Component

```jsx
// client/src/components/PropertyCard.jsx

const PropertyCard = ({ property, isWinner }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-lg p-6 ${isWinner ? "ring-4 ring-green-500" : ""}`}
    >
      {isWinner && (
        <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold inline-block mb-4">
          ✓ Recommended
        </div>
      )}

      <h3 className="text-2xl font-bold mb-2">
        ${property.price.toLocaleString()}
      </h3>

      <div className="text-gray-600 mb-4">
        {property.bedrooms} bed • {property.bathrooms} bath • {property.sqft}{" "}
        sqft
      </div>

      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium">Overall Score</span>
          <span className="text-sm font-bold">
            {property.scores.overall}/10
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full"
            style={{ width: `${property.scores.overall * 10}%` }}
          />
        </div>
      </div>

      {/* Individual Scores */}
      <div className="space-y-2 mb-4">
        <ScoreBar label="Value" score={property.scores.value} />
        <ScoreBar label="Location" score={property.scores.location} />
        <ScoreBar label="Size" score={property.scores.size} />
        <ScoreBar label="Condition" score={property.scores.condition} />
      </div>

      {/* Strengths */}
      {property.strengths && property.strengths.length > 0 && (
        <div className="mb-3">
          <h4 className="font-semibold text-green-700 mb-1">Strengths:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            {property.strengths.map((strength, idx) => (
              <li key={idx}>• {strength}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Weaknesses */}
      {property.weaknesses && property.weaknesses.length > 0 && (
        <div>
          <h4 className="font-semibold text-red-700 mb-1">Weaknesses:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            {property.weaknesses.map((weakness, idx) => (
              <li key={idx}>• {weakness}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const ScoreBar = ({ label, score }) => (
  <div>
    <div className="flex justify-between text-xs mb-1">
      <span>{label}</span>
      <span>{score}/10</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-1.5">
      <div
        className="bg-blue-500 h-1.5 rounded-full"
        style={{ width: `${score * 10}%` }}
      />
    </div>
  </div>
);

export default PropertyCard;
```

---

### 4. Priority Slider Component

```jsx
// client/src/components/PrioritySlider.jsx

const PrioritySlider = ({ label, value, onChange }) => {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="text-sm font-bold text-blue-600">{value}/10</span>
      </div>
      <input
        type="range"
        min="0"
        max="10"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
      />
    </div>
  );
};

export default PrioritySlider;
```

---

## 📦 Sample Data

```javascript
// Sample properties for testing

export const sampleProperties = [
  {
    id: "prop1",
    price: 450000,
    sqft: 2000,
    bedrooms: 3,
    bathrooms: 2,
    location: "Downtown",
    yearBuilt: 2015,
    condition: "Good",
    features: ["Garage", "Backyard", "Modern Kitchen", "Hardwood Floors"],
  },
  {
    id: "prop2",
    price: 425000,
    sqft: 1800,
    bedrooms: 3,
    bathrooms: 2,
    location: "Suburbs",
    yearBuilt: 2010,
    condition: "Excellent",
    features: ["Pool", "Large Lot", "Updated", "Deck"],
  },
  {
    id: "prop3",
    price: 475000,
    sqft: 2200,
    bedrooms: 4,
    bathrooms: 2.5,
    location: "Urban",
    yearBuilt: 2018,
    condition: "Excellent",
    features: ["Garage", "Modern Kitchen", "Smart Home", "Energy Efficient"],
  },
];
```

---

## 🎨 Tailwind CSS Classes Reference

```css
/* Common utility classes for this project */

/* Cards */
.card {
  @apply bg-white rounded-lg shadow-lg p-6;
}

/* Buttons */
.btn-primary {
  @apply bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition;
}

/* Score bars */
.score-bar {
  @apply w-full bg-gray-200 rounded-full h-2;
}

.score-fill {
  @apply bg-blue-600 h-2 rounded-full transition-all duration-300;
}

/* Winner badge */
.winner-badge {
  @apply bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold;
}
```

---

## 🔧 Environment Variables

```env
# .env.example (Backend)
OPENAI_API_KEY=your-openai-api-key-here
PORT=5000
MONGO_URI=mongodb://localhost:27017/real-estate-ai
```

```env
# .env.local.example (Frontend)
VITE_REACT_API_URL=http://localhost:5000
```

---

## 📝 Notes

- All code is provided as a starting point
- Feel free to modify and improve
- Focus on code quality and best practices
- Add error handling and validation
- Make it production-ready
