const { sql } = require('../db');

class House {
  constructor(data) {
    this.id = data.id;
    this.address = data.address;
    this.city = data.city;
    this.state = data.state;
    this.zip = data.zip;
    this.price = data.price;
    this.bedrooms = data.bedrooms;
    this.bathrooms = data.bathrooms;
    this.description = data.description;
  }

  static async find() {
    try {
      const result = await sql.query`SELECT * FROM Houses`;
      return result.recordset.map(row => new House(row));
    } catch (error) {
      throw error;
    }
  }

  async save() {
    try {
      const result = await sql.query`INSERT INTO Houses (address, city, state, zip, price, bedrooms, bathrooms, description) OUTPUT INSERTED.* VALUES (${this.address}, ${this.city}, ${this.state}, ${this.zip}, ${this.price}, ${this.bedrooms}, ${this.bathrooms}, ${this.description})`;
      this.id = result.recordset[0].id;
      return this;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = House;
