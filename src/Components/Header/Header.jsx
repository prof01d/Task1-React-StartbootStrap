import React from 'react'
import style from "./header.module.css"
export default function Header() {
  return (
    <header className={style.background}>
        <div className='container'>
            <div className="row justifybetween upperCase text-white">
                <a href="#" className={style.a_logo}>Start BootStrap</a>
                <nav>
                    <ul className='row gap-10'>
                        <li className={style.li_nav}>Portfolio</li>
                        <li className={style.li_nav}>About</li>
                        <li className={style.li_nav}>Contact Me</li>
                    </ul>
                </nav>
            </div>

        </div>

    </header>
  )
}
