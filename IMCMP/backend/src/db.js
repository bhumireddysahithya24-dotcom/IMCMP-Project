const { Sequelize } = require("sequelize");
const path = require("path");

const dbUri = process.env.DATABASE_URL;
let sequelize;

if (dbUri) {
  sequelize = new Sequelize(dbUri, {
    dialect: "postgres",
    logging: false,
    dialectOptions: {
      ssl: process.env.DB_SSL === "true" ? {
        require: true,
        rejectUnauthorized: false
      } : false
    }
  });
} else {
  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: path.join(__dirname, "../database.sqlite"),
    logging: false,
  });
}

module.exports = sequelize;
