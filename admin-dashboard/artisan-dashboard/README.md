# Artisan Dashboard

## Overview
The Artisan Dashboard is a web application designed for artisans to manage their products. It allows artisans to log in and upload product details, including product images, descriptions, prices, stock quantities, and creation timestamps. The dashboard provides a user-friendly interface for artisans to showcase their products effectively.

## Project Structure
```
artisan-dashboard
├── public
│   ├── artisan-dashboard.html      # HTML structure for the artisan dashboard
│   ├── artisan-dashboard.css       # CSS styles for the artisan dashboard
│   └── artisan-dashboard.js        # JavaScript functionality for the artisan dashboard
├── src
│   ├── server.js                   # Entry point of the server application
│   └── models
│       └── product.js              # Product model schema
├── package.json                    # npm configuration file
└── README.md                       # Documentation for the project
```

## Features
- Artisan login functionality
- Product upload form with fields for:
  - Product Name
  - Description
  - Price
  - Stock Quantity
  - Image URL
- Display section for uploaded products
- Responsive design for mobile and desktop views

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd artisan-dashboard
   ```
3. Install the required dependencies:
   ```
   npm install
   ```
4. Start the server:
   ```
   npm start
   ```
5. Open your browser and navigate to `http://localhost:3000` to access the artisan dashboard.

## Usage
- Artisans can log in using their credentials.
- Once logged in, they can fill out the product upload form to add new products.
- Uploaded products will be displayed in a dedicated section of the dashboard.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.