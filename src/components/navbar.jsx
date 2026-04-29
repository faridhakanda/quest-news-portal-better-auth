'use client'
import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import Link from 'next/link';
import React from 'react';
import userAvatar from "@/assets/user.png"
import Image from 'next/image';
import NavLink from './navlink';
import { authClient } from '@/lib/auth-client';
import { router } from 'better-auth/api';

const Navbar =  () => {

    const { data: session, isPending } = authClient.useSession();
    console.log(session, "session");
    const user = session?.user;
    console.log(user, "user");
    return (
        <div className='flex  py-2  items-center container mx-auto justify-center'>
            <div></div>
            
            <ul className='mx-auto text-[#647489] flex justify-center space-x-4'>
                <li>
                    <NavLink href="/">Home</NavLink>
                </li>
               
                <li>
                    <NavLink className={"text-yellow-500"} href="/about-us">About</NavLink>
                </li>
                <li>
                    <NavLink href="/career">Career</NavLink>
                </li>
            </ul>
            {isPending ? <span className="flex flex-col  items-center justify-center mx-auto loading loading-spinner loading-xl"></span> : user ? 
                <div className='flex space-x-2 items-center'>
                <Image src={user.photo || userAvatar} alt="user avatar" width={32} height={32} />
                <h2>{user.name}</h2>
                <button 
                    className='btn btn-info'
                    onClick={async () => {
                        await authClient.signOut()
                    }}
                >
                    <Link href="/login">Logout</Link>
                </button>
                
                
            </div> :
            <button className='btn btn-info'>
                <Link href={"/login"}>Login</Link>
            </button>
            
            }
            
        </div>
    );
};

export default Navbar;