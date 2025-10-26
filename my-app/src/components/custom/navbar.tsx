'use client'
import { Button } from "../ui/button";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
 
// import { Session } from "better-auth";

export default function Navbar () {

    const router = useRouter();

    async function sendVerifyEmail () {
        await authClient.sendVerificationEmail({
        email: "user@email.com",
        callbackURL: "/email-verified", // The redirect URL after verification
});
    }

    async function signOut () {
        await authClient.signOut({
  fetchOptions: {
    onSuccess: () => {
      router.push("/sign-in"); // redirect to login page
    },
  },
});
    }
    return(
        <>
            <nav>
                 
                <li>
                    <Button onClick={signOut}>
                        SignOut
                    </Button>
                </li>  
                <li>
                    <Button onClick={sendVerifyEmail}>
                        Verify Email
                    </Button>
                </li> 
            </nav>        
        </>
    );
}