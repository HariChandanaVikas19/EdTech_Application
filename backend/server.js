// // !Third Party modules
// const express = require("express");
// const cors = require("cors");

// // !Custom modules
// const connectDatabase = require("./config/db.config.js");
// const errorHandler = require("./middlewares/errorHandler.js");
// const envConfig = require("./config/index.config.js");
// const userRoutes = require("./routes/user.routes.js");
// const bootcampRoutes = require("./routes/bootcamp.routes.js");
// const courseRoutes = require("./routes/course.route.js");
// const googleRoutes = require("./routes/googleAuth.js");

// //% Destructuring the env
// const { PORT, MONGO_URL } = envConfig;

// //% Invoking express to create an instance of express application
// const app = express();

// //% Parsing the body of the request object
// app.use(express.urlencoded({ extended: true }));
// app.use(express.json());

// //%Handling the CORS
// app.use(cors({
//   origin:[process.env.CLIENT_URL,"http://localhost:5173"],
//   credentials : true
// }));

// //% Creating the routes
// app.use("/api/v1/auth", userRoutes);
// app.use("/api/v1/bootcamp", bootcampRoutes);
// app.use("/api/v1/course", courseRoutes);
// app.use("/api/v1", googleRoutes);

// //% Centralized error handling
// app.use(errorHandler);

// //% Function to start the server
// const startServer = async () => {
//   try {
//     //% starting the database server
//     await connectDatabase(MONGO_URL);
//     //% Listening to the server
//     let server = app.listen(PORT, () => {
//       console.log("server running on PORT ", PORT);
//     });

//     //% Handling the error received while listening
//     server.on("error", (err) => {
//       console.log("Received some error, ", err.message);
//     });
//   } catch (error) {
//     console.log("Some error occured", error.message);
//     //# Optional
//     process.exit(1);
//   }
// };

// //% starting the server
// startServer();
// !Third Party modules
const express = require("express");
const cors = require("cors");

// !Custom modules
const connectDatabase = require("./config/db.config.js");
const errorHandler = require("./middlewares/errorHandler.js");
const envConfig = require("./config/index.config.js");
const userRoutes = require("./routes/user.routes.js");
const bootcampRoutes = require("./routes/bootcamp.routes.js");
const courseRoutes = require("./routes/course.route.js");
const googleRoutes = require("./routes/googleAuth.js");

//% Destructuring the env
const { PORT, MONGO_URL } = envConfig;

//% Invoking express to create an instance of express application
const app = express();

//% Parsing the body of the request object
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

//% Handling the CORS
//  CLIENT_URL can hold one or more frontend URLs separated by commas, e.g.
//  CLIENT_URL=https://ed-tech-application.vercel.app,https://ed-tech-application-git-main-khc11.vercel.app
const allowedOrigins = [
  "http://localhost:5173",
  "https://ed-tech-application-zeta.vercel.app",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim().replace(/\/$/, "")) // trim spaces and any trailing slash
    .filter(Boolean),
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

//% Creating the routes
app.use("/api/v1/auth", userRoutes);
app.use("/api/v1/bootcamp", bootcampRoutes);
app.use("/api/v1/course", courseRoutes);
app.use("/api/v1", googleRoutes);

//% Centralized error handling
app.use(errorHandler);

//% Function to start the server
const startServer = async () => {
  try {
    //% starting the database server
    await connectDatabase(MONGO_URL);
    //% Listening to the server
    let server = app.listen(PORT, () => {
      console.log("server running on PORT ", PORT);
      console.log("CORS allowed origins: ", allowedOrigins);
    });

    //% Handling the error received while listening
    server.on("error", (err) => {
      console.log("Received some error, ", err.message);
    });
  } catch (error) {
    console.log("Some error occured", error.message);
    //# Optional
    process.exit(1);
  }
};

//% starting the server
startServer();
