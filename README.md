# Bus Tracking System

A modern bus tracking application built with React.js, featuring real-time location tracking, user authentication, and comprehensive bus management features.

## Features

- 🚌 Real-time bus tracking
- 👤 User and driver authentication
- 📅 Bus schedule management
- 🎫 Ticket booking system
- ⭐ Review and rating system
- 📊 Reporting and analytics
- 📱 Responsive design

## Project Structure

```
├── bus-tracking-frontend/    # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/           # Page components
│   │   └── css/             # Stylesheets
│   └── public/              # Static assets
├── html/                    # Original HTML files
├── css/                     # Original CSS files
├── js/                      # Original JavaScript files
└── PROJECT/                 # Database and configuration files
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the React frontend directory:
```bash
cd bus-tracking-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

### Building for Production

```bash
cd bus-tracking-frontend
npm run build
```

## Technologies Used

- **React.js** - Frontend framework
- **React Router DOM** - Client-side routing
- **CSS3** - Styling
- **JavaScript (ES6+)** - Programming language

## API Endpoints

The application uses a JSON server for data management:
- Users: `http://localhost:3000/users`
- Reviews: `http://localhost:3000/reviews`
- Bus Info: `http://localhost:3000/businfo`

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

