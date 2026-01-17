import { NAV_LINKS } from '@/constants'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Button from './Button'

const NavBar = () => {
  return (
    <nav className=' padding-container max-container flexBetween z-30 py-5 '>
        <Link href='/'>
            <Image src='/hilink-logo.svg' alt='logo' width={74} height={29}/>
        </Link>
        <ul className='hidden h-full gap-12 lg:flex'>
            {NAV_LINKS.map((link) => (
                <Link href={link.href} key={link.key} className='
                regular-16 text-gray-50 hover:font-bold transition-all cursor-pointer pb-1.5'>
                    {link.label}
                </Link>
            ))}
        </ul>
        <div className='hidden lg:flexCenter'>
        <Button
        type='button'
        title='Log in'
        icon='/user.svg'
        variant='btn_dark_green'
        /> 

        </div>
    </nav>
  )
}

export default NavBar