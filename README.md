# 🏡 Stayora – Property Rental Web Application

Stayora is a full-stack property rental web application that allows users to explore, list, and manage rental properties. Users can browse available properties, view property details, upload images, and manage their own listings.

The project is inspired by modern vacation rental platforms and aims to provide a simple and user-friendly property booking experience.

## 🚀 Features

- User Registration and Login
- Secure Authentication and Authorization
- Create New Property Listings
- View All Available Properties
- Edit and Delete Property Listings
- Upload Property Images
- Property Categories and Filtering
- Search Properties by Location and Title
- Interactive Maps using Mapbox
- Review and Rating System
- Flash Messages for User Feedback
- Responsive User Interface

## 🛠️ Technologies Used

**Frontend:**
- HTML5
- CSS3
- JavaScript
- EJS
- Bootstrap

**Backend:**
- Node.js
- Express.js

**Database:**
- MongoDB
- Mongoose

**Other Tools & Libraries:**
- Passport.js – Authentication
- Cloudinary – Image Storage
- Multer – Image Upload
- Mapbox – Maps and Geocoding
- Joi – Data Validation
- Express Session – Session Management
- Connect Flash – Flash Messages
- Method Override

## 📂 Project Structure

```text
Stayora/
│
├── controllers/
├── models/
├── routes/
├── views/
├── public/
├── utils/
├── middleware.js
├── app.js
├── schema.js
├── cloudConfig.js
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd Stayora
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and add your credentials:

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
MAP_TOKEN=your_mapbox_token
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

### 5. Start the Application

```bash
node app.js
```

Or use nodemon:

```bash
nodemon app.js
```

### 6. Open in Browser

```text
http://localhost:8080
```

## 🎯 Project Objective

The main objective of Stayora is to develop a property rental platform where users can easily discover and manage property listings. This project helped me gain practical experience in full-stack web development, database management, authentication, image uploading, and API integration.

## 👩‍💻 Developer

**Zainab Taher Shaikh**

BCA Graduate | Aspiring Full Stack Developer

- GitHub: https://github.com/zainab-001

---

⭐ If you like this project, don't forget to give it a star!
