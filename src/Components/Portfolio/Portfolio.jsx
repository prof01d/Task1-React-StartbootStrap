import React from 'react'
import style from './portfolio.module.css'
import cabin from '../../assets/img/portfolio/cabin.png'
import cake from '../../assets/img/portfolio/cake.png'
import circus from '../../assets/img/portfolio/circus.png'
import game from '../../assets/img/portfolio/game.png'
import safe from '../../assets/img/portfolio/safe.png'
import submarine from '../../assets/img/portfolio/submarine.png'
import DeviderLight from '../Devider/DeviderDark'
export default function () {
  return (
    <section className={style.section}>
        <div className='container'>
            <div className={style.center}>
                <h2 className={style.h2}>Portfolio</h2>
                <DeviderLight />
                <div className={style.imgs_container}>
                    <div className={style.img_container}>
                        <img src={cabin} alt="" />
                    </div>
                    <div className={style.img_container}>
                        <img src={cake} alt="" />
                    </div>
                    <div className={style.img_container}>
                        <img src={circus} alt="" />
                    </div>
                    <div className={style.img_container}>
                        <img src={game} alt="" />
                    </div>
                    <div className={style.img_container}>
                        <img src={safe} alt="" />
                    </div>
                    <div className={style.img_container}>
                        <img src={submarine} alt="" />
                    </div>

                </div>
            </div>
        </div>
    </section>
  )
}
