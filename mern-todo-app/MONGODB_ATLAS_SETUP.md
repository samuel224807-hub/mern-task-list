# MongoDB Atlas Setup Guide

## Step-by-Step Instructions to Connect MERN App to MongoDB Atlas

### 1. Create MongoDB Atlas Account
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)

2. Click "Try Free" or "Sign Up"
3. Create your account with email/password or Google/GitHub

### 2. Create a New Cluster
1. After logging in, click "Create a New Cluster"
2. Choose the **FREE** M0 Sandbox tier
3. Select your preferred cloud provider (AWS, Google Cloud, or Azure)
4. Choose a region close to your location
5. Keep the cluster name as "Cluster0" or give it a custom name
6. Click "Create Cluster" (this takes 3-5 minutes)

### 3. Create Database User
1. Go to **Database Access** in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Create a username (e.g., `todoapp-user`)
5. Generate a secure password or create your own
6. **IMPORTANT**: Save these credentials safely!
7. Set user privileges to "Read and write to any database"
8. Click "Add User"

### 4. Configure Network Access
1. Go to **Network Access** in the left sidebar
2. Click "Add IP Address"
3. For development, click "Allow Access from Anywhere" (0.0.0.0/0)
4. **For production**: Add only your server's specific IP address
5. Click "Confirm"

### 5. Get Connection String
1. Go to **Database** in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select "Node.js" as driver and version "4.1 or later"
5. Copy the connection string that looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### 6. Update Your .env File
1. Open `backend/.env` in your project
2. Replace the connection string with your MongoDB Atlas URI:
   ```env
   MONGODB_URI=mongodb+srv://todoapp-user:your-password@cluster0.xxxxx.mongodb.net/mern-todo-app?retryWrites=true&w=majority
   PORT=5000
   ```

### 7. Replace Placeholders
In your connection string, replace:
- `<username>` with your database username
- `<password>` with your database password
- Add `/mern-todo-app` before the `?` to specify the database name

### Example Complete URI:
```
mongodb+srv://todoapp-user:mySecurePass123@cluster0.abc123.mongodb.net/mern-todo-app?retryWrites=true&w=majority
```

### 8. Test Connection
Run your backend server:
```bash
cd backend
node server.js
```

You should see:
```
✅ MongoDB Atlas connected successfully
📍 Database: mern-todo-app
Server is running on port 5000
```

## Important Security Notes

### ⚠️ Security Best Practices:
1. **Never commit .env files**: Add `.env` to your `.gitignore`
2. **Use strong passwords**: Include uppercase, lowercase, numbers, and symbols
3. **Restrict IP access**: In production, only allow your server's IP
4. **Use environment variables**: Never hardcode credentials in your code
5. **Regular rotation**: Change passwords periodically

### 🔒 Production Deployment:
When deploying to platforms like Heroku, Vercel, or AWS:
1. Set environment variables in your hosting platform's dashboard
2. Use the same MONGODB_URI format
3. Ensure your hosting platform's IP is whitelisted in MongoDB Atlas

## Troubleshooting

### Common Issues:

1. **Authentication Failed**:
   - Check username/password in connection string
   - Ensure user has proper database permissions

2. **Network Timeout**:
   - Verify IP address is whitelisted
   - Check if you're behind a corporate firewall

3. **Database Not Found**:
   - MongoDB will create the database automatically when you insert the first document
   - Make sure database name is specified in the URI

4. **Connection String Format**:
   - Ensure no spaces in the connection string
   - URL-encode special characters in password
   - Use the SRV connection string format (mongodb+srv://)

### Need Help?
- MongoDB Atlas Documentation: https://docs.atlas.mongodb.com/
- Community Forums: https://community.mongodb.com/
- Support: Available in MongoDB Atlas dashboard