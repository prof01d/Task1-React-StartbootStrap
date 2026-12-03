import React from 'react'
import style from './contact.module.css'
import DeviderDark from '../Devider/DeviderDark'
export default function Contact() {
  return (
    <section className={style.section}>
            <div className='container'>
                <div className={style.center}>
                    <h2 className={style.h2}>Contact Me</h2>
                    <DeviderDark />
                    
                </div>
            </div>
        </section>
  )
}
