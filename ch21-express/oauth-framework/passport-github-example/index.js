import path from "node:path";
import process from "node:process";
import dotenv from "dotenv";
import express from "express";
import session from "express-session";
import passport from "passport";
import { Strategy as GitHubStrategy } from "passport-github2";

const __dirname = import.meta.dirname;

// Load .env from this example directory first, falling back to the repo root .env.
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config();

const port = process.env.PORT || "8080";
const clientID = process.env.GITHUB_CLIENT_ID;
const clientSecret = process.env.GITHUB_CLIENT_SECRET;
const callbackURL =
  process.env.GITHUB_CALLBACK_URL || `http://localhost:${port}/oauth/callback`;

if (!clientID || !clientSecret) {
  console.error(
    "Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET. Copy .env.example to .env and add your GitHub OAuth App credentials.",
  );
  process.exit(1);
}

// 1. Configure the GitHub OAuth 2.0 strategy for Passport.
// After GitHub redirects back with an authorization code, Passport exchanges it
// for an accessToken, fetches the user's GitHub profile, and invokes this verify callback.
passport.use(
  new GitHubStrategy(
    {
      clientID,
      clientSecret,
      callbackURL,
    },
    (accessToken, refreshToken, profile, done) => {
      // In a production app, you would look up or create a user record in your database.
      // For this example, we pass the GitHub profile directly to Passport.
      return done(null, profile);
    },
  ),
);

// 2. Configure session serialization.
// Passport stores the serialized user in req.session.passport.user and restores it
// as req.user on subsequent requests.
passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((user, done) => {
  done(null, user);
});

// 3. Create the Express app and configure Pug views.
const app = express();
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "pug");

// 4. Configure Express sessions and initialize Passport middleware.
app.use(
  session({
    secret: process.env.SESSION_SECRET || "keyboard cat",
    resave: false,
    saveUninitialized: false,
  }),
);
app.use(passport.initialize());
app.use(passport.session());

// Route guard middleware (modern replacement for connect-ensure-login).
function ensureLoggedIn(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }
  return res.redirect("/login");
}

// 5. Define routes.
app.get("/", (req, res) => {
  res.render("home", { user: req.user });
});

app.get("/login", (req, res) => {
  res.render("login");
});

// Redirects the user to GitHub to grant permission.
app.get(
  "/login/github",
  passport.authenticate("github", { scope: ["user:email"] }),
);

// GitHub redirects back here with ?code=... after the user approves access.
app.get(
  "/oauth/callback",
  passport.authenticate("github", { failureRedirect: "/login" }),
  (req, res) => {
    res.redirect("/");
  },
);

// Protected route: only accessible when logged in.
app.get("/profile", ensureLoggedIn, (req, res) => {
  res.render("profile", { user: req.user });
});

// Log out of Passport and destroy the Express session.
app.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    req.session.destroy(() => {
      res.redirect("/");
    });
  });
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
