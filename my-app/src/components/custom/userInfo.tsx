'use client'
import { authClient } from "@/lib/auth-client";
// import github from '../../../public/github-logo.png';

// import Image from "next/image";

export default function UserInfo () {
    const { 
        data: session,
    } = authClient.useSession() 
    if(!session) {
        return(
            <>
            <p>Not Authenticated</p>
            </>
        );
    }
    return (
        <div>
            <h1>Welcome {session.user.name}</h1>
            <h1>Welcome {session.user.email}</h1>
        </div>
    )
}