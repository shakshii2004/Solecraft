# SoleCraft – Advanced Shoe Customization & E-Commerce Platform

SoleCraft is a modern, full-featured shoe customization and e-commerce web application built with React.js. It provides a seamless user experience for browsing, customizing, purchasing shoes with personalized colors, materials, and styles.

## Architecture Overview

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │              React Application (Vite)                   │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  Pages (Landing, Product, Cart, Customize, etc) │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │        Components (Navbar, Footer, etc)         │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────────────────┐   │   │
│  │  │  Context API (Auth, Cart, Wishlist, Toast)     │   │   │
│  │  └──────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────┘   │
│                           │                                     │
│                    Axios HTTP Client                            │
│                           │                                     │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS
                            │
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND API LAYER                            │
│      https://shoesite-server.onrender.com/api/v1               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Express.js Server                                             │
│  ├── Authentication Routes (Login, Register)                   │
│  ├── Product Routes (CRUD, Search, Filter)                     │
│  ├── Category Routes (CRUD)                                    │
│  ├── Cart Routes (Add, Remove, Update)                         │
│  ├── Order Routes (Create, View, Manage)                       │
│  └── Payment Routes (Razorpay Integration)                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER                               │
│                      MongoDB                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Collections:                                                  │
│  ├── users (id, email, password, role, profile)               │
│  ├── products (title, price, variants, customizationOptions)  │
│  ├── categories (name, description)                           │
│  ├── carts (userId, items with customizations)                │
│  ├── orders (userId, items, status, payment)                  │
│  └── payments (orderId, status, transactionId)                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Data Flow Architecture

```
User Action
    │
    ├─→ Component Event Handler
    │       │
    │       ├─→ Context API Update (Local State)
    │       │
    │       ├─→ API Request (Axios)
    │       │       │
    │       │       ├─→ JWT Token Injection
    │       │       │
    │       │       ├─→ Request Interceptor
    │       │       │
    │       │       ├─→ Backend Processing
    │       │       │
    │       │       ├─→ Response Interceptor
    │       │       │
    │       │       └─→ Database Operation
    │       │
    │       ├─→ Update Context (Global State)
    │       │
    │       └─→ Toast Notification (Feedback)
    │
    └─→ UI Re-render
```

## Features

### User Features

Product Browsing
- Browse shoes by category with dynamic filtering
- Real-time search functionality across product catalog
- Advanced sorting options (price, newest, trending)
- Category-based navigation

Product Customization
- Design custom shoes with color selection (multiple options)
- Material choices (Mesh, Leather, Suede, Knit)
- Size selection (4-11 UK sizes)
- Live preview with visual effects and texture overlays

Wishlist Management
- Save favorite products for later
- Move items between wishlist and cart
- Remove items from wishlist
- Persistent wishlist storage

Shopping Cart
- Add/remove items with customizations
- Adjust quantities dynamically
- Move items between cart and wishlist
- Real-time price calculation
- Cart persistence across sessions

Checkout Process
- Secure order placement
- Customization preservation in orders
- Razorpay payment integration
- Order confirmation with success page

Order Management
- Track orders in real-time
- View order history with details
- Display customizations in order items
- Order status tracking

User Authentication
- Secure login and registration
- JWT token management
- HTTP-only cookie storage
- Protected routes and endpoints

Responsive Design
- Mobile-first approach
- Optimized for mobile, tablet, desktop
- Touch-friendly interactive elements
- Responsive images and layouts

### Admin Features

Product Management
- Create, edit, and delete products
- Manage product variants (size, stock, price)
- Upload product images
- Set original and sale prices

Customization Options
- Manage color options for products
- Manage material options for products
- Add/remove customization choices
- Real-time customization configuration

Category Management
- Create and organize product categories
- Edit category details
- Delete categories
- Manage category hierarchy

Order Monitoring
- View all customer orders
- Monitor order status
- Track payment information
- View customer customization choices

Dashboard
- Overview of key metrics
- Sales information
- Recent orders
- Admin controls

### Additional Features

Toast Notification System
- Non-intrusive feedback (success, error, info, warning)
- Auto-dismiss after 3 seconds
- Fixed positioning at top-right
- Visual icons for each notification type

Cursor Interaction Indicators
- Interactive elements properly marked with cursor-pointer
- Visual feedback on hover
- Clear call-to-action styling

Loading States
- Smooth loading indicators
- Skeleton screens for content
- Disabled buttons during submission

Error Handling
- Comprehensive error management
- User-friendly error messages
- Graceful fallbacks
- Form validation

## Technology Stack

### Frontend Technologies

Core Framework
- React 19.2.0 - UI library with latest hooks
- React Router 7.10.0 - Client-side routing and navigation
- Vite 5.0+ - Next-generation build tool with Rolldown bundler
- TypeScript compatible

Styling & Design
- Tailwind CSS 4.1.17 - Utility-first CSS framework
- Responsive grid system
- Custom component variants
- Dark mode support ready

State Management
- Context API - Cart, Authentication, Wishlist, Toast
- Custom hooks for state logic
- Centralized state management
- Minimal bundle size overhead

HTTP & API
- Axios 1.6.0 - Promise-based HTTP client
- JWT token interceptors
- Request/response transformers
- Error handling middleware

UI Components
- React Icons 5.5.0 - Icon library integration
- Custom form components
- Reusable component library
- Accessibility-focused design

### Backend Stack

API Server
- Express.js
- Node.js runtime
- RESTful API architecture
- CORS-enabled endpoints

Database
- MongoDB
- Mongoose ODM
- Document-based storage
- Schema validation

Authentication
- JWT (JSON Web Tokens)
- HTTP-only cookies
- Password hashing (bcrypt)
- Role-based access control

Payment Processing
- Razorpay integration
- Payment gateway integration
- Transaction tracking
- Webhook management

## Project Structure

```
Solecraft/
├── public/
│   ├── favicon.svg              SoleCraft logo favicon
│   └── shoe.png                 Default product image
│
├── src/
│   ├── api/
│   │   └── axios.js             API client with JWT interceptors
│   │
│   ├── components/              Reusable UI components
│   │   ├── Navbar.jsx           Navigation header with search
│   │   ├── Footer.jsx           Footer with links
│   │   ├── WatchWantWear.jsx    Video showcase component
│   │   ├── TrendingNow.jsx      Trending products grid
│   │   ├── CyberWeek.jsx        Promotional section
│   │   ├── ShoeCompare.jsx      Product comparison
│   │   ├── FAQ.jsx              Frequently asked questions
│   │   ├── Returns.jsx          Returns policy page
│   │   ├── PrivacyPolicy.jsx    Privacy policy page
│   │   ├── TrackOrder.jsx       Order tracking component
│   │   ├── AdminLayout.jsx      Admin page wrapper
│   │   └── ToastContext.jsx     Toast notification system
│   │
│   ├── context/                 State management contexts
│   │   ├── AuthContext.jsx      User authentication state
│   │   ├── CartContext.jsx      Shopping cart with customizations
│   │   ├── WishlistContext.jsx  Wishlist management
│   │   └── ToastContext.jsx     Notification state
│   │
│   ├── pages/                   Page components
│   │   ├── LandingPage.jsx      Home page with hero
│   │   ├── Collection.jsx       Product listing page
│   │   ├── ProductDetails.jsx   Individual product view
│   │   ├── Customize.jsx        Customization designer
│   │   ├── Cart.jsx             Shopping cart page
│   │   ├── Checkout.jsx         Checkout process
│   │   ├── Wishlist.jsx         Wishlist page
│   │   ├── Orders.jsx           Order history
│   │   ├── OrderDetail.jsx      Order detail view
│   │   ├── OrderSuccess.jsx     Payment confirmation
│   │   ├── About.jsx            About company page
│   │   ├── Login.jsx            User login
│   │   ├── Register.jsx         User registration
│   │   └── admin/               Admin pages
│   │       ├── Dashboard.jsx    Admin dashboard
│   │       ├── Products.jsx     Product management
│   │       ├── ProductForm.jsx  Product creation/editing
│   │       ├── Categories.jsx   Category management
│   │       └── Orders.jsx       Order management
│   │
│   ├── App.jsx                  Main application wrapper
│   ├── App.css                  Global styles
│   ├── index.css                Base styles
│   ├── main.jsx                 React entry point
│   └── pages/
│
├── index.html                   HTML template with SEO
├── vite.config.js              Vite configuration
├── tailwind.config.js          Tailwind CSS configuration
├── postcss.config.js           PostCSS configuration
├── eslint.config.js            ESLint rules
├── package.json                Dependencies and scripts
├── package-lock.json           Dependency lock file
└── README.md                   This file
```

## Getting Started

### Prerequisites

- Node.js 16.0.0 or higher
- npm 8.0.0 or yarn 1.22.0+
- Git for version control
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)

### Installation Steps

Step 1: Clone the Repository
```bash
git clone <repository-url>
cd Solecraft
```

Step 2: Install Dependencies
```bash
npm install
```

Step 3: Start Development Server
```bash
npm run dev
```

The application will be available at http://localhost:5173

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

Output is generated in the dist/ directory.

## Development Setup

### Environment Configuration

Create a .env file in the root directory (if needed):

```
VITE_API_URL=https://shoesite-server.onrender.com/api/v1
VITE_APP_NAME=SoleCraft
```

### Development Commands

Start Dev Server
```bash
npm run dev
```

Build for Production
```bash
npm run build
```

Preview Production Build
```bash
npm run preview
```

Lint Code
```bash
npm run lint
```

Format Code (if configured)
```bash
npm run format
```

## State Management Architecture

### Context Structure

AuthContext
- User authentication state
- Login/logout functionality
- Token management
- User profile data
- Admin role detection

CartContext
- Shopping cart items
- Customization data (color, material)
- Quantity management
- Cart persistence
- Server synchronization

WishlistContext
- Wishlist items
- Add/remove operations
- Move to cart functionality
- Persistent storage

ToastContext
- Toast notification queue
- Success/error/info/warning types
- Auto-dismiss functionality
- Toast removal handlers

### Context API Flow

```
Component 1                Component 2                Component 3
    │                           │                           │
    └──────────┬─────────────────┴───────────────────┘
               │
        useContext(CartContext)
               │
        ┌──────┴──────┐
        │             │
    Dispatch      Receive
    Action        Updated State
        │             │
        └──────┬──────┘
               │
        CartContext
        Provider
               │
         Global State
           (cart items)
```

## API Integration

### Base Configuration

```
Base URL: https://shoesite-server.onrender.com/api/v1
Authentication: JWT via HTTP-only cookies
Headers: Content-Type: application/json
Timeout: 30 seconds
```

### API Endpoints Overview

Authentication
- POST /auth/login - User login
- POST /auth/register - User registration
- POST /auth/logout - User logout
- GET /auth/me - Current user info

Products
- GET /product/products - List all products
- GET /product/:id - Get product details
- POST /product/admin/create - Create product (admin)
- PUT /product/admin/update/:id - Update product (admin)
- DELETE /product/delete/:id - Delete product (admin)

Categories
- GET /cat/admin - List categories
- POST /cat/create - Create category (admin)
- PUT /cat/update/:id - Update category (admin)
- DELETE /cat/delete/:id - Delete category (admin)

Cart
- GET /cart - Get user's cart
- POST /cart/addItem - Add item with customizations
- PUT /cart/update/:sku - Update cart item quantity
- DELETE /cart/remove/:sku - Remove item from cart
- POST /cart/clear - Clear entire cart

Orders
- GET /orders - List user's orders
- GET /orders/:orderNumber - Get specific order
- POST /orders/create - Create new order
- PUT /orders/:orderId/status - Update order status (admin)

Payments
- POST /payment/create-order - Create Razorpay order
- POST /payment/verify - Verify payment

### Customization Data Structure

```javascript
product: {
  _id: ObjectId,
  title: String,
  description: String,
  price: Number,
  originalPrice: Number,
  category: ObjectId,
  variants: [
    {
      sku: String,
      size: Number,
      stock: Number,
      price: Number
    }
  ],
  customizationOptions: {
    colors: [
      { name: "Midnight Black" },
      { name: "Ice White" },
      { name: "Crimson Rush" },
      { name: "Electric Blue" }
    ],
    materials: [
      "Mesh",
      "Leather",
      "Suede",
      "Knit"
    ]
  },
  imageUrl: [String],
  createdAt: Date,
  updatedAt: Date
}

cartItem: {
  sku: String,
  productId: String,
  title: String,
  size: Number,
  quantity: Number,
  price: Number,
  customizations: {
    color: String,
    material: String
  },
  image: String
}
```

## Security Considerations

### Authentication & Authorization

JWT Token Management
- Tokens stored in HTTP-only cookies
- Automatic token refresh on expiration
- Token injection in all authenticated requests
- Secure cookie attributes (Secure, HttpOnly, SameSite)

Protected Routes
- Route guards for authenticated pages
- Admin-only page access control
- Automatic redirect to login for unauthorized access

### Data Protection

Input Validation
- Client-side form validation
- Server-side validation on backend
- Sanitization of user inputs
- Prevention of XSS attacks

CORS Configuration
- Restricted origin verification
- Credential inclusion in requests
- Safe HTTP methods only

### Best Practices

- Never expose sensitive data in localStorage
- Use HTTP-only cookies for tokens
- Validate all user inputs
- Implement rate limiting on backend
- Use HTTPS for all communications

## Performance Optimization

### Code Splitting

React Router Code Splitting
- Each page loaded on demand
- Lazy loading with Suspense
- Reduced initial bundle size
- Faster first contentful paint

### Build Optimization

Vite Optimization
- ES module bundling
- Minification for production
- Gzip compression
- Asset optimization

Tailwind CSS
- Purged unused styles
- Tree-shaking unused utilities
- Optimized CSS output
- Canonical class names

### Caching Strategies

Browser Caching
- Static asset caching
- Service worker integration (optional)
- Cache busting with hashes
- Long-term caching for vendors

## Browser Compatibility

Supported Browsers
- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari 14+
- Chrome Mobile 90+

Notes
- ES6+ features used (requires modern browser)
- CSS Grid and Flexbox support required
- Local Storage API required
- Fetch API required

## Known Limitations

Customization Preview
- Color preview uses CSS filters (visual approximation)
- Material textures are simulated with CSS gradients
- Not pixel-perfect representation of final product

Payment Gateway
- Redirects to Razorpay hosted checkout
- No embedded payment form
- Test mode requires special credentials

Search & Filter
- Search is case-insensitive
- Limited to product title and category
- No full-text search on description

## Testing Recommendations

Unit Testing
- Test individual components with React Testing Library
- Test Context API logic separately
- Test API axios interceptors
- Mock API responses with MSW

Integration Testing
- Test user workflows end-to-end
- Test cart operations with customizations
- Test checkout flow
- Test authentication flows

Performance Testing
- Measure Lighthouse scores
- Check bundle size
- Monitor Core Web Vitals
- Test with slower network speeds

## Deployment Guide

### Hosting Options

Vercel (Recommended for Vite)
- Automatic build optimization
- Edge functions support
- Serverless functions available
- Free tier with generous limits

Netlify
- Automatic builds from git
- Serverless functions
- Form handling
- Analytics included

AWS, Azure, GCP
- Full control
- Scalable infrastructure
- CDN integration
- Advanced monitoring

### Pre-deployment Checklist

Code Quality
- All tests passing
- No console errors
- Code linting clean
- Performance optimized

Security
- Environment variables configured
- Secrets not in code
- CORS properly configured
- SSL certificates valid

Environment
- API endpoints updated
- Database connection verified
- Payment gateway configured
- File uploads working

Build Verification
- Production build successful
- Assets loading correctly
- Network requests working
- No source maps exposed

## Future Enhancements

Phase 1: Core Improvements
- Implement real-time product 3D visualization
- Add advanced AR try-on feature
- Enable social sharing of custom designs
- Create design templates and presets

Phase 2: Expansion
- Multi-language support (i18n)
- Advanced analytics dashboard
- Email notifications for orders
- Loyalty and rewards program

Phase 3: Advanced Features
- Machine learning for size recommendations
- AI-powered design suggestions
- Subscription box service
- Community design sharing platform

Phase 4: Scale
- Mobile app (React Native/Flutter)
- Offline functionality
- Advanced inventory management
- B2B wholesale platform

## Troubleshooting

Common Issues

Application Won't Start
- Clear node_modules and reinstall: rm -rf node_modules && npm install
- Check Node version: node --version
- Clear Vite cache: rm -rf .vite

API Connection Errors
- Verify backend server is running
- Check API URL in configuration
- Verify CORS settings on backend
- Check network connectivity

Cart Data Not Persisting
- Verify localStorage is enabled
- Check browser storage quota
- Review Context API implementation
- Check API network requests

Login Issues
- Clear cookies: DevTools > Application > Cookies
- Verify JWT token format
- Check authentication interceptors
- Review backend auth routes

## Development Resources

Documentation
- React Official Documentation: https://react.dev
- React Router Documentation: https://reactrouter.com
- Tailwind CSS Documentation: https://tailwindcss.com
- Vite Documentation: https://vitejs.dev
- Axios Documentation: https://axios-http.com

Tools
- VS Code Editor: https://code.visualstudio.com
- React Developer Tools (Browser Extension)
- Redux/Context DevTools
- Postman (API Testing)

Learning Resources
- React Patterns
- State Management Best Practices
- Web Performance Optimization
- Security Best Practices

## Project Statistics

Code Metrics
- Total React Components: 25+
- Pages Implemented: 15+
- Admin Pages: 4
- Context Providers: 4
- API Endpoints Consumed: 20+
- Lines of Code: 5000+
- Build Size: 277 KB (gzipped: 91 KB)

Performance Metrics
- Build Time: ~500ms
- Initial Load: < 3s (Fast 3G)
- Lighthouse Score: 80+
- Core Web Vitals: Passing
- Bundle Size: Optimized

## License

This project is part of a university curriculum. All rights reserved.

## Support & Contact

For issues, questions, or contributions:
1. Check README.md and documentation
2. Review FAQ section
3. Contact development team
4. Report bugs with detailed description

## Contributors

Developed by: University Project Team
Date: December 2025
Version: 1.0.0## Purpose

This project was developed for learning, academic submission, and portfolio demonstration.
It focuses on frontend architecture, state management, and clean UI design.

## Author

Developed by Shakshi

## License

This project is for educational and portfolio use only.
