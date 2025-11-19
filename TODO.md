# TODO: Integrate SQL Server Database into Backend

## Steps to Complete

- [x] Install mssql package for Node.js SQL Server connectivity
- [x] Create backend/db.js file to handle SQL Server connection using provided dbConfig
- [x] Update backend/server.js to connect to SQL Server instead of MongoDB
- [ ] Create backend/models/House.js as a SQL Server-based model for houses using raw mssql queries
- [ ] Update backend/models/User.js to use SQL Server instead of Mongoose
- [ ] Update backend/routes/auth.js to use the new User model
- [ ] Update backend/routes/houses.js to use the new House model
- [x] Update backend/package.json to include mssql dependency
- [ ] Install dependencies with npm install
- [ ] Use SQL Server Management Studio to create HouseRentalDB database and tables (Users: id, username, email, password; Houses: id, title, description, price, etc.)
- [ ] Test server connection and routes
- [ ] Verify user registration, login, and house operations
