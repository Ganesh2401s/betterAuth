import client from "@/lib/db"; // your mongodb client
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { openAPI } from "better-auth/plugins";

// import { nextCookies } from "better-auth/next-js";
// import { resend } from "@/helper/sendVerificationEmail";
// import { sendEmail } from "../../sendEmails/email";

import { Resend } from "resend";
import VerifyEmail from "@/emails/verification-email";

const resend = new Resend(process.env.RESEND_API_KEY as string);

export const auth = betterAuth({
  database: mongodbAdapter(client.db("ganeshsingh37713_db_user")),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    
    emailVerification: {
      
      sendVerificationEmail: async ({ user, url }: {user: Session, url: string}) => {
          await resend.emails.send({
                from: `${process.env.EMAIL_SENDER_NAME} <${process.env.EMAIL_SENDER_ADDRESS}>`,
                to: [user?.user.email],
                subject: "Verify your email",
                react:  (VerifyEmail({ username: user?.user.name, verifyUrl: url })),
            });
        },

      sendOnSignUp: true,
    },
  },
  user: {
    additionalFields: {
      isStudent: {
        type: "boolean",
        default: true
      }
    }
  },
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
    google: {
      prompt: "select_account",
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  plugins: [openAPI(),],
});

export type Session = typeof auth.$Infer.Session;
