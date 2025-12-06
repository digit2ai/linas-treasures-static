// API Configuration for Lina's Treasures
//
// IMPORTANT: Update this URL before deploying!
// Replace 'YOUR-RINGLYPRO-URL' with your actual Render backend URL
// Example: 'https://ringlypro-crm.onrender.com'

const CONFIG = {
  // Backend API URL - Points to your RinglyPro CRM
  API_BASE_URL: 'https://aiagent.ringlypro.com',

  // API endpoint for Lina's Treasures
  API_ENDPOINT: '/api/linas-treasures',

  // Full API URL
  get API_URL() {
    return this.API_BASE_URL + this.API_ENDPOINT;
  },

  // Site settings
  PRODUCTS_PER_PAGE: 12,
  SITE_NAME: "Lina's Treasures",
  SUPPORT_EMAIL: 'support@linastreasures.com',

  // Stripe publishable key (add when ready)
  STRIPE_PUBLISHABLE_KEY: 'pk_test_...',
};

// For development/testing with local server, uncomment this:
// CONFIG.API_BASE_URL = 'http://localhost:3000';
