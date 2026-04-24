"use client"
import { SignInButton, SignUpButton } from '@clerk/nextjs';
import { Show, UserButton } from '@clerk/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { Button } from './ui/button';
const Header = () => {
  
    return (
        <>
            <nav className='fixed top-0 left-0 right-0 backdrop-blur-xl z-20 '>
                <div className='max-w-7xl mx-auto px-6 py-4 flex item-center justify-between '>
                    {/* logo */}
                    <Link href={"/"} className='flex item-center'>
                        <Image src="/spott.png"
                            alt="Spott" width={500}
                            height={500}
                            className="w-full h-11"
                            priority />
                        {/* pro badge */}
                    </Link>

                    {/* search & Location - Desktop only */}

                    {/* Right side Action */}
                    <div className='flex items-center space-x-4'>
                        <Show when="signed-out">
                            <SignInButton mode = "modal" >
                                <Button className="sm">Sign In</Button>
                            </SignInButton>
                            <SignUpButton mode ="modal">
                                <button className="bg-purple-700 text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                                    Sign Up
                                </button>
                            </SignUpButton>
                        </Show>
                        <Show when="signed-in">
                            <UserButton />
                        </Show>
                    </div>
                </div>
                {/* mobile search & Location - Below Header */}
                
            </nav>
            {/*model*/}
        </>
    );
};

export default Header;