# NomadNivaas - Tourism Website

A modern, interactive tourism website showcasing India's incredible destinations with AI-powered chatbot assistance.

## Features

### 🖼️ Enhanced Photo Gallery
- **Side-by-side layout**: Images and descriptions displayed together
- **Navigation controls**: Browse through gallery images with prev/next buttons
- **Rich descriptions**: Detailed information about each destination
- **Responsive design**: Works perfectly on all devices

### ⭐ Advanced Rating System
- **Interactive star rating**: Click stars to rate destinations
- **Visual feedback**: Dynamic text updates and animations
- **Review display**: Beautiful cards showing user reviews with star ratings
- **Date tracking**: Automatic timestamp for each review

### 📍 Destination Information
- **Detailed destination info**: Location, best time to visit, and entry fees
- **Beautiful info cards**: Elegant design with gradient backgrounds
- **Hover effects**: Interactive animations for better user experience

### 🤖 AI Chatbot
- **OpenAI integration**: Powered by GPT-3.5-turbo
- **Quick actions**: Pre-defined buttons for common queries
- **Typing indicator**: Visual feedback while AI is responding
- **Travel assistance**: Specialized in India tourism planning

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` file in the root directory with your API keys:

```env
# Google Gemini API Configuration
GEMINI_API_KEY=your_gemini_api_key_here

# Razorpay API Configuration (for payments)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Server Configuration
PORT=3000
# Environment
NODE_ENV=development
```

### 3. Get API Keys

#### OpenAI API Key
1. Visit [OpenAI Platform](https://platform.openai.com/)
2. Create an account and get your API key
3. Add it to your `.env` file


### 4. Run the Application
```bash
npm start
```

The website will be available at `http://localhost:3000`

## Project Structure

```
TOURISM WEBSITE MAKING/
├── index.html          # Main HTML file
├── styles.css          # All CSS styles
├── js/
│   ├── server.js       # Express server with chatbot API
│   ├── script.js       # Main JavaScript functionality
│   └── modal.js        # Photo gallery modal functionality
├── images/             # Destination images
├── config.js           # Configuration file
├── package.json        # Node.js dependencies
└── README.md          # This file
```

## Key Improvements Made

### Photo Gallery
- ✅ Side-by-side image and description layout
- ✅ Navigation controls for browsing images
- ✅ Rich descriptions for each destination
- ✅ Responsive design for mobile devices

### Rating System
- ✅ Interactive star rating interface
- ✅ Visual feedback and animations
- ✅ Enhanced review display with timestamps
- ✅ Better user experience

### Destination Information
- ✅ Detailed destination info cards
- ✅ Beautiful gradient designs
- ✅ Interactive hover effects
- ✅ Scroll animations

### Chatbot Integration
- ✅ OpenAI API integration
- ✅ Environment variable configuration
- ✅ Quick action buttons
- ✅ Typing indicators and better UX

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **AI**: OpenAI GPT-3.5-turbo
- **Styling**: Custom CSS with modern animations
- **Features**: Scroll animations, interactive elements

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your own tourism website!

## Support

For any issues or questions, please contact the development team:
- cs.ishan78@gmail.com
- asim.syed1967@gmail.com
- nazeeruddinnawaz75@gmail.com
- mustafahashmi.zain@gmail.com
- nabeehafatima023@gmail.com
