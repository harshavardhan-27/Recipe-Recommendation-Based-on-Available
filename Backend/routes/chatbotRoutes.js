const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const router = express.Router();

// Replace this with your actual Google AI API key
// Get it from: https://makersuite.google.com/app/apikey
const API_KEY = process.env.GOOGLE_AI_API_KEY || 'AIzaSyCSJv3sIz7Wyqt_fubnnxxrBMHp8gdnbe0';
const genAI = new GoogleGenerativeAI(API_KEY);

// Try different models that might be more compatible
let model;
try {
  model = genAI.getGenerativeModel({ model: 'gemini-pro' });
} catch (error) {
  console.log('gemini-pro not available:', error.message);
  try {
    model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  } catch (error2) {
    console.log('gemini-1.5-flash not available:', error2.message);
    try {
      model = genAI.getGenerativeModel({ model: 'text-bison' });
    } catch (error3) {
      console.log('text-bison not available:', error3.message);
      model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    }
  }
}

// POST /api/chatbot/chat
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({
        error: 'Message is required and must be a non-empty string'
      });
    }

    let response = '';

    // Comprehensive Recipe Database (PRIMARY SYSTEM)
    const recipeDatabase = {
      'chicken 65': {
        name: 'Chicken 65',
        ingredients: [
          '500g chicken, cut into pieces',
          '2 tbsp yogurt',
          '1 tbsp ginger-garlic paste',
          '1 tsp red chili powder',
          '1 tsp coriander powder',
          '1 tsp cumin powder',
          '½ tsp turmeric powder',
          '1 tsp garam masala',
          'Salt to taste',
          '2 tbsp oil',
          '10-12 curry leaves',
          '2 green chilies, slit',
          'Fresh coriander for garnish'
        ],
        instructions: [
          'Marinate chicken with yogurt, ginger-garlic paste, and all spices for 30 minutes',
          'Heat oil in a pan and fry marinated chicken until golden and cooked through',
          'In the same oil, add curry leaves and green chilies',
          'Add the fried chicken back to the pan and toss well',
          'Garnish with fresh coriander and serve hot'
        ]
      },
      'chicken curry': {
        name: 'Chicken Curry',
        ingredients: [
          '500g chicken, cut into pieces',
          '2 onions, sliced',
          '2 tomatoes, chopped',
          '2 tbsp oil',
          '1 tbsp ginger-garlic paste',
          '1 tsp red chili powder',
          '1 tsp coriander powder',
          '1 tsp cumin powder',
          '½ tsp turmeric powder',
          '1 tsp garam masala',
          'Salt to taste',
          'Fresh coriander for garnish'
        ],
        instructions: [
          'Heat oil and fry chicken pieces until golden, remove and set aside',
          'In the same oil, sauté onions until golden brown',
          'Add ginger-garlic paste and cook for 2 minutes',
          'Add tomatoes and all spices, cook until oil separates',
          'Add chicken back, cover and cook for 15-20 minutes',
          'Garnish with coriander and serve with rice or roti'
        ]
      },
      'butter chicken': {
        name: 'Butter Chicken',
        ingredients: [
          '500g chicken, cut into pieces',
          '1 cup heavy cream',
          '2 tbsp butter',
          '1 onion, chopped',
          '2 tomatoes, pureed',
          '1 tbsp ginger-garlic paste',
          '1 tsp red chili powder',
          '1 tsp garam masala',
          'Salt to taste',
          'Fresh coriander for garnish'
        ],
        instructions: [
          'Marinate chicken with salt and half the ginger-garlic paste for 30 minutes',
          'Heat butter and cook chicken until golden, remove',
          'Sauté onion in the same pan until golden',
          'Add remaining ginger-garlic paste, cook for 2 minutes',
          'Add tomato puree, spices, and cook for 5 minutes',
          'Add cream and chicken, simmer for 10 minutes',
          'Garnish with coriander and serve hot'
        ]
      },
      'biryani': {
        name: 'Chicken Biryani',
        ingredients: [
          '500g basmati rice',
          '500g chicken, cut into pieces',
          '2 large onions, sliced',
          '1/4 cup oil',
          '2 tbsp ginger-garlic paste',
          '2 tomatoes, chopped',
          '1/2 cup yogurt',
          'Whole spices: 2 bay leaves, 4 green cardamom, 2 black cardamom, 1 cinnamon stick',
          '2 tsp red chili powder',
          '1 tsp turmeric powder',
          '2 tsp biryani masala',
          'Salt to taste',
          'Saffron soaked in 1/4 cup warm milk',
          'Fresh mint and coriander'
        ],
        instructions: [
          'Fry onions until golden and crispy, set aside',
          'Marinate chicken with yogurt, ginger-garlic paste, and spices for 1 hour',
          'Cook chicken until 70% done',
          'Parboil rice with whole spices until 70% cooked',
          'In a heavy-bottomed pot, layer rice and chicken',
          'Top with fried onions, mint, coriander, and saffron milk',
          'Cover with dough and cook on dum for 45 minutes',
          'Gently mix and serve with raita'
        ]
      },
      'paneer butter masala': {
        name: 'Paneer Butter Masala',
        ingredients: [
          '250g paneer, cubed',
          '1 large onion, chopped',
          '2 tomatoes, chopped',
          '1/4 cup heavy cream',
          '2 tbsp butter',
          '1 tbsp ginger-garlic paste',
          '1 tsp red chili powder',
          '1 tsp garam masala',
          '1 tsp coriander powder',
          'Salt to taste',
          'Fresh coriander for garnish'
        ],
        instructions: [
          'Heat butter and sauté onion until golden',
          'Add ginger-garlic paste, cook for 2 minutes',
          'Add tomatoes and all spices, cook until soft',
          'Blend the mixture to a smooth paste',
          'Cook the paste for 5 minutes',
          'Add cream and paneer cubes, simmer for 5 minutes',
          'Garnish with coriander and serve hot with naan'
        ]
      },
      'dal tadka': {
        name: 'Dal Tadka',
        ingredients: [
          '1 cup yellow lentils (toor dal)',
          '3 cups water',
          '1 onion, chopped',
          '2 tomatoes, chopped',
          '2 tbsp oil',
          '1 tsp cumin seeds',
          '1/2 tsp turmeric powder',
          '1 tsp red chili powder',
          '1 tsp coriander powder',
          'Salt to taste',
          'Fresh coriander for garnish'
        ],
        instructions: [
          'Cook lentils with turmeric and salt until soft',
          'Heat oil, add cumin seeds',
          'Add onion, sauté until golden',
          'Add tomatoes and spices, cook until soft',
          'Add cooked lentils and simmer for 10 minutes',
          'Garnish with coriander and serve hot'
        ]
      },
      'aloo gobi': {
        name: 'Aloo Gobi',
        ingredients: [
          '2 potatoes, cubed',
          '1 cauliflower, cut into florets',
          '2 tbsp oil',
          '1 tsp cumin seeds',
          '1 onion, sliced',
          '1 tsp ginger-garlic paste',
          '1 tsp red chili powder',
          '1 tsp coriander powder',
          '1/2 tsp turmeric powder',
          'Salt to taste',
          'Fresh coriander for garnish'
        ],
        instructions: [
          'Heat oil and fry potatoes until golden, remove',
          'In same oil, add cumin seeds',
          'Add onion, sauté until golden',
          'Add ginger-garlic paste, cook for 2 minutes',
          'Add spices and cook for 1 minute',
          'Add cauliflower and potatoes, mix well',
          'Cover and cook for 15-20 minutes',
          'Garnish with coriander and serve hot'
        ]
      },
      'naan': {
        name: 'Naan Bread',
        ingredients: [
          '2 cups all-purpose flour',
          '1/4 cup yogurt',
          '1/2 tsp baking soda',
          '1 tsp baking powder',
          '1/2 tsp salt',
          '1/4 cup warm milk',
          '1 tbsp oil',
          'Butter for brushing'
        ],
        instructions: [
          'Mix flour, baking soda, baking powder, and salt',
          'Add yogurt, warm milk, and oil to make soft dough',
          'Knead for 5 minutes and let rest for 2 hours',
          'Roll into oval shapes',
          'Cook on hot tawa or grill until bubbles form',
          'Brush with butter and serve hot'
        ]
      },
      'gulab jamun': {
        name: 'Gulab Jamun',
        ingredients: [
          '1 cup milk powder',
          '1/4 cup all-purpose flour',
          '1/4 tsp baking soda',
          '2 tbsp ghee',
          '1/4 cup milk',
          'Oil for deep frying',
          'For syrup: 1 cup sugar, 1 cup water, few cardamom pods'
        ],
        instructions: [
          'Mix milk powder, flour, and baking soda',
          'Add ghee and milk to form soft dough',
          'Make small balls from the dough',
          'Deep fry on medium heat until golden',
          'Prepare sugar syrup with cardamom',
          'Add fried balls to hot syrup and let soak for 30 minutes',
          'Serve warm or at room temperature'
        ]
      },
      'masala chai': {
        name: 'Masala Chai',
        ingredients: [
          '2 cups water',
          '1 cup milk',
          '2 tbsp black tea leaves',
          '2 tbsp sugar',
          '2-3 green cardamom pods',
          '1 inch cinnamon stick',
          '4-5 black peppercorns',
          '1 inch ginger, sliced'
        ],
        instructions: [
          'Boil water with all spices for 5 minutes',
          'Add tea leaves and boil for 2 minutes',
          'Add milk and sugar, bring to boil',
          'Strain and serve hot',
          'Enjoy your perfect cup of chai! ☕'
        ]
      }
    };

    // Enhanced recipe matching (PRIMARY SYSTEM)
    const lowerMessage = message.toLowerCase();
    
    // Check for recipe matches first
    let foundRecipe = null;
    for (const [key, recipe] of Object.entries(recipeDatabase)) {
      if (lowerMessage.includes(key) || key.includes(lowerMessage.replace('recipe', '').trim())) {
        foundRecipe = recipe;
        break;
      }
    }

    if (foundRecipe) {
      response = `Here's the recipe for ${foundRecipe.name}:

**Ingredients:**
${foundRecipe.ingredients.map(ing => `- ${ing}`).join('\n')}

**Instructions:**
${foundRecipe.instructions.map((step, index) => `${index + 1}. ${step}`).join('\n')}

Enjoy your cooking! 🍽️`;
    } else if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      response = 'Hello! I\'m your Machaha cooking assistant. I can help you with recipes, cooking tips, and food-related questions. What would you like to cook today?';
    } else if (lowerMessage.includes('thank')) {
      response = 'You\'re welcome! Happy cooking! If you need more recipes or cooking tips, just ask. 😊';
    } else {
      // Enhanced fallback with popular recipes
      response = `I understand you're asking about: "${message}"

I have recipes for many popular dishes including:
🍗 **Chicken**: Chicken 65, Chicken Curry, Butter Chicken, Biryani
🧀 **Vegetarian**: Paneer Butter Masala, Aloo Gobi, Dal Tadka
🍞 **Breads**: Naan
🍰 **Desserts**: Gulab Jamun
☕ **Beverages**: Masala Chai

Try asking me for specific recipes like "chicken 65 recipe" or "butter chicken recipe"! 

For the best experience, consider setting up a Google AI API key for unlimited recipe access.`;
    }

    // Optional: Try Google AI for enhanced responses (secondary)
    if (response.includes('Try asking me for specific recipes')) {
      try {
        const result = await model.generateContent(`Provide a helpful cooking tip or recipe suggestion for: ${message}`);
        const aiResponse = await result.response;
        const enhancedResponse = aiResponse.text();
        
        if (enhancedResponse && enhancedResponse.length > 10 && !enhancedResponse.includes('error')) {
          response += `\n\n**AI Tip:** ${enhancedResponse}`;
        }
      } catch (aiError) {
        console.log('Google AI enhancement failed, using recipe database response');
      }
    }

    res.json({
      response: response,
      success: true
    });

  } catch (error) {
    console.error('Error in chatbot route:', error);
    res.status(500).json({
      error: 'Failed to process message',
      message: error.message,
      success: false
    });
  }
});

module.exports = router;
