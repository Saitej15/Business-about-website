# Telangana Refrigeration Company

A professional website for Telangana Refrigeration Company, providing refrigeration and appliance services in Telangana.

## Features

- Responsive design that works on all devices
- Contact form with backend integration
- Service request system
- Branch locations with contact information
- Modern UI with animations
- WhatsApp integration for quick communication

## Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB Atlas account (for the database)

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd telangana-ref
   ```

2. **Install dependencies**
   ```bash
   cd frontend/backend
   npm install express mongoose cors dotenv
   ```

3. **Set up environment variables**
   Create a `.env` file in the `frontend/backend` directory with your MongoDB connection string:
   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=3000
   ```

4. **Start the server**
   ```bash
   node server.js
   ```

5. **Open in browser**
   Visit `http://localhost:3000` in your web browser

## Project Structure

```
frontend/
├── index.html          # Main HTML file
├── style.css          # Main styles
├── js/
│   └── main.js        # Client-side JavaScript
└── backend/
    ├── server.js      # Express server
    └── .env           # Environment variables
```

## Technologies Used

- Frontend: HTML5, CSS3, JavaScript (ES6+)
- Backend: Node.js, Express.js
- Database: MongoDB (MongoDB Atlas)
- Icons: Font Awesome
- Styling: CSS Variables, Flexbox, Grid

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For any inquiries, please contact us at telanganarefrigerationcompany@gmail.com
