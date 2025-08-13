# Netflix Clone

A modern Netflix clone built with React, Vite, and Firebase, featuring user authentication and real movie data from The Movie Database (TMDB) API.

## 🎬 Features

- **User Authentication**: Sign up, login, and logout functionality using Firebase Auth
- **Movie Browsing**: Browse movies by different categories (Now Playing, Top Rated, Popular, Upcoming)
- **Responsive Design**: Clean, modern UI that works across different screen sizes
- **Movie Player**: Individual movie pages with detailed information
- **Real Movie Data**: Integration with TMDB API for authentic movie content and images
- **Smooth Navigation**: React Router for seamless page transitions
- **Toast Notifications**: User feedback for authentication actions

## 🛠️ Technologies Used

- **Frontend**: React 18, Vite
- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **API**: The Movie Database (TMDB) API
- **Routing**: React Router DOM
- **Styling**: CSS3 with custom components
- **Notifications**: React Toastify

## 📋 Prerequisites

Before running this project, make sure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- Firebase account
- TMDB API account

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/netflix-clone.git
   cd netflix-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore Database
   - Copy your Firebase configuration

4. **Set up TMDB API**
   - Create an account at [The Movie Database](https://www.themoviedb.org/)
   - Get your API key from the API section

5. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   VITE_TMDB_API_KEY=your_tmdb_api_key
   ```

6. **Update Firebase configuration**
   Update `src/firebase.js` with your Firebase config or use environment variables.

7. **Run the development server**
   ```bash
   npm run dev
   ```

8. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
netflix-clone/
├── public/
├── src/
│   ├── assets/          # Images and static files
│   ├── components/      # Reusable components
│   │   ├── Navbar/
│   │   ├── TitleCards/
│   │   └── Footer/
│   ├── pages/           # Main pages
│   │   ├── Home/
│   │   ├── Login/
│   │   └── Player/
│   ├── firebase.js      # Firebase configuration
│   ├── App.jsx          # Main App component
│   └── main.jsx         # Entry point
├── .env                 # Environment variables
├── package.json
└── vite.config.js
```

## 🔧 Key Components

### Home Page
- Hero section with featured content
- Multiple movie categories
- Horizontal scrolling movie cards

### Authentication
- User registration and login
- Protected routes
- Session management

### Movie Cards
- Dynamic movie fetching from TMDB
- Horizontal scroll navigation
- Click-to-play functionality

### Player Page
- Individual movie details
- Video player integration

## 🎯 Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Movies**: Scroll through different movie categories
3. **Watch Movies**: Click on any movie card to view details
4. **Navigation**: Use the navbar to access different sections

## 🚧 Future Enhancements

- [ ] Search functionality
- [ ] User watchlists and favorites
- [ ] Movie recommendations
- [ ] Video streaming integration
- [ ] User profiles
- [ ] Movie reviews and ratings
- [ ] Mobile app version
- [ ] Advanced filtering options
- [ ] Social features (sharing, reviews)

## 📝 API Endpoints Used

- **TMDB API**: 
  - `GET /now_playing` - Currently playing movies
  - `GET /top_rated` - Top rated movies
  - `GET /popular` - Popular movies
  - `GET /upcoming` - Upcoming releases

## 🔐 Security Notes

- Firebase handles authentication securely
- API keys should be stored in environment variables
- Consider implementing additional security rules in Firestore

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [The Movie Database (TMDB)](https://www.themoviedb.org/) for providing the movie data API
- [Firebase](https://firebase.google.com/) for authentication and database services
- [React](https://reactjs.org/) and [Vite](https://vitejs.dev/) for the development framework

## 📞 Contact

Your Name - your.email@example.com

Project Link: [https://github.com/yourusername/netflix-clone](https://github.com/yourusername/netflix-clone)

---

**Note**: This is a clone project built for educational purposes. Netflix is a trademark of Netflix, Inc.
