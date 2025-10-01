✅ Project overview - 
Food View is a web app that showcases short food reels for users to watch and enjoy. Users can register, log in, like, and save their favorite videos. 
A visit button lets them explore food partner profiles easily. Food partners can also register and log in to manage their content.
Food partners can upload, update, and delete food reels.
JWT is used for secure authentication and route protection.
The app supports two roles: users and food partners, each with different permissions.
The interface is simple and user-friendly for everyone.
Food View connects food lovers with creators through engaging videos.
It makes discovering and sharing food experiences easy and fun.

⚙️ Tech stack used - 
Frontend: React
Backend: Node.js
Database: MongoDB

🚀 How to run the project locally
Frontend:
Run the command npm run dev in the frontend folder to start the React app.
Backend:
Run the command npx nodemon server.js in the backend folder to start the Node.js server.

🔐 API Authentication Details
The app uses JWT (JSON Web Tokens) for secure API authentication.
Users and food partners must log in to receive a token.
This token is sent with API requests to verify the user’s identity.
Protected routes check the token to allow or deny access based on user roles.
This ensures only authorized users can perform specific actions, like uploading or liking reels.

🔁 CRUD Explanation
The main entity in the app is the Food Reel (video content).
Create: Food partners can add new food reels by uploading videos.
Read: Both users and food partners can view the reels.
Update: Food partners can edit details or replace videos of their reels.
Delete: Food partners can remove their reels from the platform.

📫 Postman Collection
You can test all API endpoints using the Postman collection available here:
[https://r54444.postman.co/workspace/Food-view~5275f89a-e8f1-4ef9-90ea-f653e892a82f/request/37258270-4ea729f6-bdae-40bc-a4e3-bfe6afa7cbe1?action=share&creator=37258270]

To scale this stack for production, here’s what I’d do:

Frontend:
Build and host the optimized React app on a CDN for fast global delivery. Enhance UI for smooth interactions, including chat and comments, using efficient state management.

Backend:
Deploy scalable servers with load balancing and WebSockets to support real-time chat and handle growing user traffic efficiently.




















