const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError =require("./utils/ExpressError.js");



const dbUrl=process.env.ATLASTDB_URL;

const session=require("express-session");
const MongoStore = require('connect-mongo').default;
const flash= require("connect-flash");
const passport= require("passport");
const LocalStrategy = require("passport-local");
const User= require("./models/user.js");


const listingRouter= require("./routes/listing.js");
const reviewRouter=require("./routes/review.js")
const userRouter=require("./routes/user.js")


// main()
//   .then(() => {
//     console.log("Connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect(dbUrl);
// }
async function main() {
    await mongoose.connect(dbUrl);
    await Listing.find({}); 
    await User.find({});
  
}

app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));

const store=MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", () =>{
  console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOptions ={
  store,
  secret: process.env.SECRET,
  resave:false,
  saveUninitialized: false,
  cookie: {
    expires: Date.now() + 7 * 24 * 60 *60 *1000,
    maxAge : 7 * 24 * 60 *60 *1000,
    httpOnly: true,
  },
};






app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next) => {
  res.locals.success= req.flash("success");
   res.locals.error= req.flash("error");
  res.locals.currUser=req.user;
  next();
});


// app.get("/demouser", async (req, res) => {
//     let fakeUser = new User({
//         email: "student@gmail.com",
//         username: "delta-student"
//     });

//     let registeredUser = await User.register(fakeUser, "helloworld");

//     res.send(registeredUser);
// });
// console.log("Listing model connection:", Listing.db.name);
// console.log("Listing ready state:", Listing.db.readyState);
// console.log("Main connection:", mongoose.connection.name);
// console.log("Main ready state:", mongoose.connection.readyState);

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));
});


app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong" } = err;

    if (res.headersSent) {
        return next(err);
    }

    res.status(statusCode).render("error.ejs", { err });
});


main()
  .then(() => {
    console.log("Connected to DB");

    app.listen(8080, () => {
      console.log("Server is listening on port 8080");
    });
  })
  .catch((err) => {
    console.log("Database connection failed:", err);
  });

