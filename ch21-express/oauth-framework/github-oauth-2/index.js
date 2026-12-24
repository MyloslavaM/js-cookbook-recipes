import crypto from "node:crypto";
import path from "node:path";
import process from "node:process";
import dotenv from "dotenv";
import express from "express";

const __dirname = import.meta.dirname;

// Load .env from this example directory first, falling back to the repo root .env.
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config();

const port = process.env.PORT || "8080";
const clientId = process.env.GITHUB_CLIENT_ID;
const clientSecret = process.env.GITHUB_CLIENT_SECRET;
const callbackUrl =
  process.env.GITHUB_CALLBACK_URL || `http://localhost:${port}/oauth/callback`;

if (!clientId || !clientSecret) {
  console.error(
    "Missing GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET. Copy .env.example to .env and add your GitHub OAuth App credentials.",
  );
  process.exit(1);
}

// In-memory store for demo purposes (like tokenValues in the cookbook's twitter-oauth-1).
// In production, store per-user state and tokens in a session/database.
const tokenValues = {
  state: null,
  accessToken: null,
};

const menu =
  '<a href="/get/account">Account Details</a><br />' +
  '<a href="/get/repos">Recent Repositories</a><br />';

const app = express();

// 1. Visiting "/" starts the OAuth 2.0 Authorization Code flow by redirecting to GitHub.
app.get("/", (req, res) => {
  // Random state parameter protects against CSRF attacks.
  tokenValues.state = crypto.randomBytes(16).toString("hex");

  const authorizeUrl = new URL("https://github.com/login/oauth/authorize");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", callbackUrl);
  authorizeUrl.searchParams.set("scope", "read:user");
  authorizeUrl.searchParams.set("state", tokenValues.state);

  res.redirect(authorizeUrl.toString());
});

// 2. GitHub redirects here with ?code=...&state=... after the user approves access.
app.get("/oauth/callback", async (req, res) => {
  const { code, state } = req.query;

  if (!code || state !== tokenValues.state) {
    return res.status(400).send("Invalid OAuth callback state or missing code.");
  }

  try {
    // Exchange the temporary authorization code for a GitHub access token.
    const tokenRes = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code,
          redirect_uri: callbackUrl,
        }),
      },
    );

    const tokenData = await tokenRes.json();

    if (tokenData.error || !tokenData.access_token) {
      return res
        .status(400)
        .send(`Error getting GitHub access token: ${JSON.stringify(tokenData)}`);
    }

    tokenValues.accessToken = tokenData.access_token;
    return res.send(menu);
  } catch (err) {
    return res.status(500).send(`OAuth token exchange failed: ${err.message}`);
  }
});

// Helper for authenticated GitHub REST API requests.
async function fetchGitHubApi(endpoint) {
  const apiRes = await fetch(`https://api.github.com${endpoint}`, {
    headers: {
      Authorization: `Bearer ${tokenValues.accessToken}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "js-cookbook-oauth-framework",
    },
  });

  if (!apiRes.ok) {
    throw new Error(`GitHub API error (${apiRes.status}): ${await apiRes.text()}`);
  }

  return apiRes.json();
}

// 3. Call the GitHub API for the authenticated user's profile.
app.get("/get/account", async (req, res) => {
  if (!tokenValues.accessToken) {
    return res.redirect("/");
  }

  try {
    const user = await fetchGitHubApi("/user");
    return res.send(`<pre>${JSON.stringify(user, null, 2)}</pre>${menu}`);
  } catch (err) {
    return res.status(500).send(`Problems getting account: ${err.message}`);
  }
});

// 4. Call the GitHub API for the user's recently updated public repositories.
app.get("/get/repos", async (req, res) => {
  if (!tokenValues.accessToken) {
    return res.redirect("/");
  }

  try {
    const repos = await fetchGitHubApi("/user/repos?per_page=5&sort=updated");
    const summary = repos.map((repo) => ({
      name: repo.full_name,
      url: repo.html_url,
      stars: repo.stargazers_count,
    }));
    return res.send(`<pre>${JSON.stringify(summary, null, 2)}</pre>${menu}`);
  } catch (err) {
    return res.status(500).send(`Problems getting repos: ${err.message}`);
  }
});

app.listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});
