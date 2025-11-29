import authUser from "@/app/actions/auth/authUser";
import CredentialsProvider from "next-auth/providers/credentials";
import GitHubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import dbConnect, { collectionNameObj } from "./dbConnect";

export const authOptions = {
  // Configure one or more authentication providers
  providers: [
    CredentialsProvider({
      // The name to display on the sign in form (e.g. "Sign in with...")
      name: "Credentials",
      // `credentials` is used to generate a form on the sign in page.
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      // You can pass any HTML attribute to the <input> tag through the object.
      credentials: {
        email: { label: "Email", type: "text", placeholder: "Enter Email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, req) {
        console.log(credentials);
        // Add logic here to look up the user from the credentials supplied
        const user = await authUser(credentials);
        console.log(user);
        if (user) {
          // Any object returned will be saved in `user` property of the JWT
          return user;
        } else {
          // If you return null then an error will be displayed advising the user to check their details.
          return null;

          // You can also Reject this callback with an Error thus the user will be sent to the error page with the error message as a query parameter
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  pages: {
    signIn: "/authPage",
  },
  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      // console.log({ user, account, profile, email, credentials });
      if (account) {
        const { providerAccountId, provider } = account;
        const { email: user_email, name, image } = user;
        const usersCollection = dbConnect(collectionNameObj.userCollection);
        const isExistUser = await usersCollection.findOne({
          providerAccountId,
        });
        if (!isExistUser) {
          const payload = {
            providerAccountId,
            provider,
            email: user_email,
            name,
            image,
          };
          await usersCollection.insertOne(payload);
        }
      }
      // async sessionStorage({session,token,user}){
      //   console.log({session,token,user});
      // }
      // async jwt({token,account,user,isNewUser, profile}){
      //   console.log({token,account,user,isNewUser, profile});
      //   if (user) {
      //     token.userName = user.userName || user.name;
      //     token.role= user.role || "user";

      //   }
      // }
      return true;
    },
  },
};
