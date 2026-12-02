import React from 'react'
import style from "./header.module.css"
export default function Header() {
  return (
    <header className={style.background}>
        <div className='container'>
            <div className="row justifybetween upperCase text-white">
                <a href="#" className='font-black'>Start BootStrap</a>
                <nav>
                    <ul className='row gap-10 font-bold' >
                        <li>Portfolio</li>
                        <li>About</li>
                        <li>Contact Me</li>
                    </ul>
                </nav>
            </div>

        </div>

    </header>
  )
}
