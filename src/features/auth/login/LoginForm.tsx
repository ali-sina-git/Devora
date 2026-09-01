'use client'

import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";
import { useState } from "react";

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const submitUsername = () => {
        localStorage.setItem('username', username);
    }

    return (
        <div className="w-75 xs:w-85 sm:w-130 md:w-150 lg:w-100 xl:w-125 h-130 p-10 flex flex-col items-center gap-5
            rounded-2xl bg-(--surface-secondary) border border-(--border)"
        >
            <p className="font-semibold text-3xl sm:text-5xl text-(--text-primary)">
                Welcome <span className="text-(--primary)">back</span>
            </p>
            <p className="text-(--text-secondary) sm:text-xl">
                Login to your Devora account
            </p>
            <div className="w-full flex flex-col gap-2">
                <label htmlFor="" className="text-(--text-primary)">User name</label>
                <Input value={username} onChange={(e) => { setUsername(e.target.value) }} type="text" placeholder="Enter your user name..." className="h-10" />
            </div>
            <div className="w-full flex flex-col gap-2">
                <label htmlFor="" className="text-(--text-primary)">Password</label>
                <Input type="password" placeholder="Enter your password..." className="h-10" />
            </div>
            <div className="w-full">
                <p className="flex gap-2 text-(--text-primary)">
                    <input type="checkbox" name="" id="" />
                    Remember me
                </p>
            </div>
            <Button onClick={submitUsername} variant={'primary'} className={'h-10 w-full'}>
                <Link href={'/dashboard'} className="w-full h-full flex justify-center items-center gap-2">
                    Sign in
                    <GoArrowRight className="w-5 h-5" />
                </Link>
            </Button>
            <p className="text-(--text-primary) text-sm">Dont have an account? <Link href={'/register'} className="text-(--primary)">Sign up</Link></p>
        </div>
    )
}

export default LoginForm;