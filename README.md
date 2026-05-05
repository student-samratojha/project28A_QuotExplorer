# QUOTExplorer 🚀

A futuristic, high-performance quote management system designed for discovering, curating, and sharing inspirational wisdom. Built with a focus on speed, security, and a cutting-edge aesthetic.

## ✨ Features

- **Futuristic UI/UX**: Ultra-dark theme featuring glassmorphism, glowing borders, and smooth floating animations.
- **Inspirational Library**: Access a live collection of powerful quotes fetched via API.
- **Personal Vault**: Users can save and manage their own library of wisdom.
- **Admin Console**: A robust dashboard for administrators to manage users, quotes, and monitor system-wide activities.
- **Secure Audits**: Real-time logging of platform actions for maximum transparency and security.
- **Offline Access**: Functional "Download" feature to export quotes as text files.

## 🛠️ Tech Stack

- **Runtime**: [Node.js](https://nodejs.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Templating**: [EJS](https://ejs.co/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Security**: [bcrypt](https://github.com/kelektiv/node.bcrypt.js) for password hashing

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd project28A
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:**
   Create a `.env` file in the root directory and add your `MONGO_URI`, `PORT`, and `SESSION_SECRET`.

4. **Run the Application:**
   ```bash
   npm start
   ```