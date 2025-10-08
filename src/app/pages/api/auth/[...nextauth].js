// pages/api/auth/[...nextauth].js
import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
// You can also add GitHubProvider or other OAuth providers

export default NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // Add other providers here (e.g., GitHub, Facebook)
  ],
  secret: process.env.JWT_SECRET, // This is optional, but recommended for JWT encryption.
  session: {
    strategy: 'jwt', // Use JWT session strategy for scalability
  },
});
