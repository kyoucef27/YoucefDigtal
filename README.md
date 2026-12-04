# React Digital Products Shop

A modern e-commerce web application built with React and Vite for selling digital products like Netflix accounts, game subscriptions, software licenses, and more. Features instant digital delivery via email.

## Group Members

- Kefif Youcef Chihab (section B group 2)
- Zeghmar Douaa (section B group 1)

## Features

- Browse digital products (Streaming services, Gaming subscriptions, Software licenses)
- Category filtering (Streaming, Gaming, Software, Other)
- Product search functionality
- Product quick view and detailed product pages
- Shopping cart with add/remove functionality
- User favorites list
- Digital delivery via email (no shipping costs)
- Product details including platform, subscription duration, and delivery method
- Back to top navigation

## Live Demo

Visit the live application at: https://stellar-monstera-73124f.netlify.app/

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

- Node.js (v16 or later)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kyoucef27/react-webapp-shop.git
   cd react-webapp-shop
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. Open your browser and navigate to:
   ```
   http://127.0.0.1:5173
   ```

## Building for Production

To build the application for production, run:

```bash
npm run build
# or
yarn build
```

The build files will be generated in the `dist` directory.
you can run the build using :

```bash
serve dist

```

## Technologies Used

- React
- Vite
- CSS/SCSS for styling
- Custom React hooks for state management


## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.


## Product Schema

Digital products include the following properties:
- **name**: Product name
- **price**: Product price in DA
- **category**: Streaming, Gaming, Software, or Other
- **platform**: Platform name (e.g., Netflix, PlayStation, Windows)
- **subscriptionDuration**: 1-month, 3-months, 6-months, 1-year, lifetime, or N/A
- **productType**: account, subscription, license, or gift-card
- **deliveryMethod**: email, instant, or manual
- **inStock**: Boolean indicating availability

## Acknowledgments

- All product images and brand names are for demonstration purposes only
