# WanderLust 🌍

A full-stack vacation rental platform where users can list properties, book accommodations, and leave reviews. Built with Node.js, Express, MongoDB, and modern web technologies.

## Features ✨

- **User Authentication**: Sign up, login, and secure session management with Passport.js
- **Listing Management**: Create, read, update, and delete property listings
- **Image Hosting**: Upload and store images on Cloudinary
- **Reviews & Ratings**: Leave reviews and ratings for properties
- **Geolocation**: Mapbox integration for location-based listing display
- **Responsive Design**: Bootstrap-based responsive UI
- **Flash Messages**: Real-time feedback for user actions
- **User Ownership**: Only property owners can edit/delete their listings

## Tech Stack 🛠️

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (local or Atlas)
- **ODM**: Mongoose
- **Authentication**: Passport.js with Local Strategy
- **Session Management**: express-session with MongoDB Store

### Frontend
- **View Engine**: EJS (Embedded JavaScript)
- **Styling**: Bootstrap 5
- **Maps**: Mapbox GL
- **Form Handling**: Multer (file uploads)
- **HTTP**: Method-override for PUT/DELETE

### External Services
- **Cloud Storage**: Cloudinary v2 (image uploads)
- **Geolocation**: Mapbox SDK

## Installation 📦

### Prerequisites
- Node.js v14+
- MongoDB (local or Atlas)
- Cloudinary account
- Mapbox account

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/wanderlust.git
cd wanderlust
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env` file** in the root directory
```
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRETE=your_cloudinary_api_secret
MAP_TOKEN=your_mapbox_token
ATLASDB_URL=mongodb://127.0.0.1:27017/wanderlust
SECRET=your_session_secret_key
```

4. **Start MongoDB**
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

5. **Start the server**
```bash
npm start
```

6. **Access the application**
Open your browser and navigate to `http://localhost:8080`

## Project Structure 📁

```
wanderlust/
├── app.js                 # Main application entry point
├── cloudConfig.js         # Cloudinary configuration
├── middleware.js          # Custom middleware
├── package.json
├── README.md
│
├── controller/            # Route controllers
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── models/                # Mongoose schemas
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/                # Express routes
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/                 # EJS templates
│   ├── layouts/
│   ├── includes/
│   ├── listings/
│   ├── users/
│   └── error.ejs
│
├── public/                # Static files
│   ├── CSS/
│   │   ├── style.css
│   │   └── rating.css
│   └── js/
│       ├── script.js
│       └── map.js
│
├── utils/                 # Utility functions
│   ├── ExpressError.js
│   └── wrapAsync.js
│
└── init/                  # Database seeding
    ├── index.js
    └── data.js
```

## Usage 🚀

### Creating a Listing
1. Log in to your account
2. Click "Airbnb your home" in the navbar
3. Fill in the listing details (title, description, price, location)
4. Upload a property image
5. Submit to create the listing

### Editing/Deleting Listings
1. View a listing you own
2. Click "Edit" to modify details or image
3. Click "Delete" to remove the listing
4. Only owners can edit/delete their own listings

### Leaving Reviews
1. Visit any listing detail page
2. Scroll to "Leave a Review"
3. Select a rating (1-5 stars)
4. Add your comments
5. Click "Submit"

### Searching Listings
1. Use the search bar in the navbar
2. Enter a destination name
3. View filtered results

## Database Seeding 🌱

To populate the database with sample listings:

```bash
node init/index.js
```

This will insert 34 sample vacation properties with images, descriptions, prices, and locations.

## API Endpoints 🔌

### Listings
- `GET /listings` - View all listings
- `GET /listings/new` - Form to create new listing
- `POST /listings` - Create a listing
- `GET /listings/:id` - View listing details
- `GET /listings/:id/edit` - Edit listing form
- `PUT /listings/:id` - Update listing
- `DELETE /listings/:id` - Delete listing

### Reviews
- `POST /listings/:id/reviews` - Add review to listing
- `DELETE /listings/:id/reviews/:reviewId` - Delete review

### Users
- `GET /signup` - Registration form
- `POST /signup` - Register user
- `GET /login` - Login form
- `POST /login` - Authenticate user
- `GET /logout` - Logout user

## Configuration ⚙️

### Environment Variables
Create a `.env` file with the following:

```
# Cloudinary
CLOUD_NAME=your_cloud_name
CLOUD_API_KEY=your_api_key
CLOUD_API_SECRETE=your_api_secret

# Mapbox
MAP_TOKEN=your_mapbox_token

# Database
ATLASDB_URL=mongodb://127.0.0.1:27017/wanderlust

# Session
SECRET=your_secret_key_for_sessions
```

### MongoDB Connection
- **Local**: `mongodb://127.0.0.1:27017/wanderlust`
- **Atlas**: `mongodb+srv://username:password@cluster.mongodb.net/wanderlust?retryWrites=true&w=majority`

## Troubleshooting 🔧

### Port Already in Use
```bash
# Find process using port 8080
netstat -ano | findstr :8080

# Kill the process
taskkill /PID <PID> /F
```

### MongoDB Connection Issues
- Ensure MongoDB service is running
- Verify connection string in `.env`
- Check IP whitelist for Atlas clusters

### Image Upload Errors
- Verify Cloudinary credentials
- Check `.env` for correct API keys
- Ensure file size is under limits

## Future Enhancements 🎯

- [ ] Payment integration (Stripe)
- [ ] Email notifications
- [ ] Advanced filtering and sorting
- [ ] Bookmark/wishlist feature
- [ ] Host profile pages
- [ ] Message system between users
- [ ] Calendar availability
- [ ] Mobile app

## Contributing 🤝

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License 📄

This project is open source and available under the MIT License.

## Support 💬

For questions or issues, please:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Include steps to reproduce the problem

## Author ✍️

**Bisesta Shah** - [GitHub Profile](https://github.com/bisestashah-commits)

---

Made with ❤️ by the WanderLust team
