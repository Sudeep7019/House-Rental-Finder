const { sql } = require('../db');

class User {
  constructor(data) {
    this.id = data.id;
    this.username = data.username;
    this.email = data.email;
    this.password = data.password;
  }

  static async findOne(query) {
    try {
      const result = await sql.query`SELECT * FROM Users WHERE email = ${query.email}`;
      if (result.recordset.length > 0) {
        return new User(result.recordset[0]);
      }
      return null;
    } catch (error) {
      throw error;
    }
  }

  async save() {
    try {
      const result = await sql.query`INSERT INTO Users (username, email, password) OUTPUT INSERTED.* VALUES (${this.username}, ${this.email}, ${this.password})`;
      this.id = result.recordset[0].id;
      return this;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;
