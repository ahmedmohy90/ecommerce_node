const mongoose = require("mongoose");

const dbConnection = () => {
  mongoose
    .connect(process.env.DB_URL)
    .then(() => console.log("DB connected"))
    .catch((error) => {
      console.log(error);
      process.exit(1);
    });
};
module.exports = dbConnection;
