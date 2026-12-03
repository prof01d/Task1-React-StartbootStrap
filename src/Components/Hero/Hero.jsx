import React from 'react'
import style from './hero.module.css'
import avatar from '../../assets/img/avataaars.svg'
import DeviderLight from '../Devider/DeviderLight'
export default function Hero() {
  return (
    <section className={style.background}>
        <div className='container '>
            <div className='col gap-5 text-white'>
                <img className={style.img_width} src={avatar} alt="Avatar" />
                <h1 className={style.bootstrap}>Start Bootstrap</h1>
                <DeviderLight />
                <p className={style.Para}>Graphic Artist - Web Designer - Illustrator</p>
            </div>

        </div>
    </section>
  )
}
