const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GitHubStrategy = require("passport-github2").Strategy;
const prisma = require("./prisma");
const { generateAccessToken, generateRefreshToken } = require("../utils/jwt");

async function handleOAuthLogin(provider, profile, done) {
  try {
    const providerUserId = profile.id;
    const email = profile.emails?.[0]?.value || `${provider}_${profile.id}@oauth.local`;
    const name = profile.displayName || "OAuth User";

    // Check if provider already linked
    let authProvider = await prisma.authProvider.findUnique({
      where: {
        provider_provider_user_id: {
          provider,
          provider_user_id: providerUserId,
        },
      },
      include: { user: true },
    });

    if (authProvider) {
      return done(null, authProvider.user);
    }

    // Check if user exists by email
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name,
        },
      });
    }

    // Link provider
    await prisma.authProvider.create({
      data: {
        provider,
        provider_user_id: providerUserId,
        user_id: user.id,
      },
    });

    return done(null, user);
  } catch (error) {
    return done(error, null);
  }
}

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      return handleOAuthLogin("google", profile, done);
    }
  )
);

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: "/api/auth/github/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      return handleOAuthLogin("github", profile, done);
    }
  )
);

module.exports = passport;