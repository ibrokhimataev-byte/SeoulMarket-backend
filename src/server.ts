import dotenv from 'dotenv';         // const moment = require("moment");
dotenv.config();                    //console.log('PORT:', process.env.PORT);
                                   //console.log("MONGO_URL:", process.env.MONGO_URL);
                                  // cluster => database => collection => document
import mongoose from 'mongoose';
import app from "./app";

mongoose.
connect(process.env.MONGO_URL as string, {})
.then((data) => {
    console.log("MongoDB connection succeed");
    const PORT = process.env.PORT ?? 3009;
    app.listen(PORT, function () {
        console.info(`The server is running successfully on port: ${PORT}`);
        console.info(`Admin project on http://localhost:${PORT}/admin \n`);
  });
})
.catch((err) => console.log("ERROR on connection MongoDB", err));                                                                      
                                    