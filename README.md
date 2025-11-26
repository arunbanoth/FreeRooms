# FreeRooms – MERN Rental Property Finder

FreeRooms is a full-stack MERN application that helps tenants find rental rooms and allows owners to list properties for rent.  
This project includes authentication, role-based access, property management, and a clean modern UI.

---

## Features

### Authentication
- Register and Login (JWT-based)
- Role-based accounts: Owner and Tenant

### Features for Owners
- Add new rental properties
- View "My Listings"
- Edit existing listings
- Delete listings

### Features for Tenants
- Browse all available properties
- Filter by city, property type, and rent range
- View full property details
- Add or remove favorites
- View saved favorite properties

### UI/UX
- Clean, modern UI
- Styled components for:
  - Login
  - Register
  - Home page
  - Favorites
  - Add Property
  - My Listings

---

## Tech Stack

### Frontend
- React (Vite)
- Context API (Authentication)
- Axios
- Custom CSS

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT Authentication

### Database
- MongoDB (local Compass)
- Can be easily configured for MongoDB Atlas

---

## Project Structure

```
FreeRooms/
│
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── context/
│   │   ├── services/
│   │   ├── styles.css
│   │   └── App.jsx
│   └── package.json
│
└── server/                  # Node + Express backend
    ├── src/
    │   ├── controllers/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   └── index.js
    ├── .env
    └── package.json
```

---

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/arunbanoth/FreeRooms.git
cd FreeRooms
```

---

## 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```
MONGO_URI=mongodb://127.0.0.1:27017/freerooms
JWT_SECRET=yourSecretKey
PORT=5000
```

Run the backend:

```bash
npm run dev
```

Backend runs at:  
http://localhost:5000

---

## 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs at:  
http://localhost:5173

---

## API Endpoints

### Auth Endpoints

| Method | Endpoint               | Description     |
|--------|------------------------|-----------------|
| POST   | /api/auth/register    | Register user   |
| POST   | /api/auth/login       | Login user      |

### Property Endpoints

| Method | Endpoint                   | Description                |
|--------|-----------------------------|----------------------------|
| POST   | /api/properties            | Add property              |
| GET    | /api/properties            | Get all properties        |
| GET    | /api/properties/:id        | Get single property       |
| PUT    | /api/properties/:id        | Edit property             |
| DELETE | /api/properties/:id        | Delete property           |
| GET    | /api/properties/my         | Owner's properties        |

### Favorites Endpoints

| Method | Endpoint               | Description             |
|--------|------------------------|-------------------------|
| POST   | /api/favorites/:id    | Add to favorites        |
| GET    | /api/favorites        | Get all favorites       |
| DELETE | /api/favorites/:id    | Remove from favorites   |

---

## Screenshots (Add yours later)

- Login Page  
- Home Page  
- Property Details  
- Favorites Page  
- My Listings  
- Add Property Page  

---

## Future Enhancements

- Property image uploads  
- Chat between tenant and owner  
- Map view for location-based searching  
- Deployment to Netlify/Vercel (frontend) and Render/Railway (backend)  
- Migration to MongoDB Atlas  

---

## Contributing

Pull requests are welcome.  
For major changes, please open an issue first.

---

## License

MIT License

