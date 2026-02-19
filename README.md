# AI Chatbot Project


This repository contains a simple chatbot 
application with separate backend and frontend 
folders.


## Project Structure


```
Backend/
  index.js
  package.json
  controllers/
    chatbot.message.js
  models/
    bot.model.js
    user.model.js
  routes/
    chatbot.routes.js


Frontend/
  vite-project/  (React/Vite application)
```


## Backend Setup


1. Navigate to the backend directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with the following 
variables:
   ```env
   PORT=4002
   MONGO_URI="<your-mongodb-connection-string>"
   ```
4. Start the server:
   ```bash
   npm start
   ```
5. API endpoint:
   - POST `http://localhost:4002/bot/v1/message` 
with JSON body `{ "text": "hello" }`


## Frontend Setup


1. Navigate to the frontend project:
   ```bash
   cd Frontend/vite-project
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. The React app runs on `http://localhost:5173` 
by default and calls the backend API.


## Notes


- Ensure MongoDB is running and the `MONGO_URI` 
is correct.
- Modify the React component in `src/component/
Bot.jsx` to point at the correct backend URL if 
necessary.
- This project uses ES modules (`type: "module"` 
in package.json).


## License


This project is for demonstration purposes.
