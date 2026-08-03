import React from 'react'
import Link from "next/link";
import Image from "next/image";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { ChevronDown, FileText, GraduationCap, LayoutDashboard, PenBox, StarsIcon } from 'lucide-react';
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { CheckUser } from '@/lib/checkUser';

const Header = async() => {

    await CheckUser()

    return (
        <header className="fixed top-0 w-full border-b bg-background/80 backdrop-blur-md z-50 supports-[backdrop-filter]:bg-background/60">
            <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/">
                    <Image src="/logo.png" alt="CareerForge logo" width={280} height={80} className="h-16 py-1 w-auto object-contain" />
                </Link>
                <div className='flex items-center space-x-2 md:space-x-4'>
                    <Show when="signed-in">
                        <Link href={"/dashboard"}>
                            <Button>
                                <LayoutDashboard className='h-4 w-4' />
                                <span className='hidden md:block '>Industry insights</span>
                            </Button>
                        </Link>


                        <DropdownMenu>
                            <DropdownMenuTrigger render={<Button variant="outline" />}>
                                <StarsIcon className='h-4 w-4' />
                                <span className='hidden md:block '>Growth tools</span>
                                <ChevronDown className='w-4 h-4' />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                <DropdownMenuGroup>
                                    <DropdownMenuItem>
                                        <Link href={"/resume"} className='flex items-center gap-2'>
                                            <FileText className='h-4 w-4' />
                                            Build Resume
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <Link href={"/ai-cover-letter"} className='flex items-center gap-2'>
                                            <PenBox className='h-4 w-4' />
                                            Cover Letter
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <Link href={"/interview"} className='flex items-center gap-2'>
                                            <GraduationCap className='h-4 w-4' />
                                            Interview Prep
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </Show>

                    <Show when="signed-out">
                        <SignInButton />
                        {/* <SignUpButton>
                            <button className="bg-purple-700 text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                                Sign Up
                            </button>
                        </SignUpButton> */}
                    </Show>
                    <Show when="signed-in">
                        <UserButton appearance={{
                            elements: {
                                avatarBox: "w-10 h-10",
                                userButtonPopoverCard: "shadow-xl",
                                userPreviewMainIdentifier: "font-semibold"
                            }
                        }} />
                    </Show>
                </div>
            </nav>
        </header>
    )
}

export default Header
