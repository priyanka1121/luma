'use client';
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { SignInButton, SignUpButton, UserButton, Show, useUser } from '@clerk/nextjs'

const navItems = [
    {label: "Library", href: "/" },
    {label: "Add New", href: "/books/new"},
]




const Navbar = () => {
  const pathname = usePathname();
  const { user } = useUser();
  return (
    <header className='w-full fixed z-50 bg-[var(--bg-primary)]'>
        <div className='wrapper navbar-height py-4 flex justify-between items-center'>
            <Link href="/" className="flex gap-0.5 items-center">
                <Image src="/assets/logo.png" alt="Luma Logo" width={42} height={26} />
                <span className='logo-text'>Luma</span>
            
            </Link>
        
            <nav className='w-fit flex gap-7.5 items-center'>
                {navItems.map(({label, href}) => {
                    const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
                    return (
                        <Link href={href} key={label} className={`nav-link-base ${isActive ? 'nav-link-active' : 'text-black hover:opacity-70'}`} >
                            {label}
                        </Link>
                    )
                })}
            </nav>
        
            <div className='flex gap-3 items-center'>
                <Show when="signed-out">
                    <SignInButton />
                    <SignUpButton />
                </Show>
                <Show when="signed-in">
                    <UserButton />
                    {user?.firstName && (
                        <Link href='/subscriptions' className='nav-user-name'>
                            {user.firstName}
                        </Link>
                    )}
                </Show>
            </div>
        </div>
    </header>
  )
}

export default Navbar