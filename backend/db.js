const sql = require('mssql');

const dbConfig = {
    user: "sa",
    password: "Sudeepkp@7979",
    server: "Sql server Authentication",
    database: "HouseRentalDB",
    options: {
        trustServerCertificate: true
    }
};

const connectDB = async () => {
    try {
        await sql.connect(dbConfig);
        console.log('SQL Server connected');
    } catch (err) {
        console.error('SQL Server connection error:', err);
    }
};

module.exports = { connectDB, sql };
