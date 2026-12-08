// Vercel Web Analytics initialization
// This file imports and initializes the @vercel/analytics package

import { inject } from '../node_modules/@vercel/analytics/dist/index.mjs';

// Initialize Vercel Web Analytics
inject({
  mode: 'auto', // Automatically detects development vs production
  debug: false  // Set to true for debugging
});
