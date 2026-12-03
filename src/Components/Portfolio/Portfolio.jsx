import React from 'react'
import style from './portfolio.module.css'
import cabin from '../../assets/img/portfolio/cabin.png'
import cake from '../../assets/img/portfolio/cake.png'
import circus from '../../assets/img/portfolio/circus.png'
import game from '../../assets/img/portfolio/game.png'
import safe from '../../assets/img/portfolio/safe.png'
import submarine from '../../assets/img/portfolio/submarine.png'
export default function () {
  return (
    <section>
        <div className='container'>
            <div className={style.center}>
                <h2>Portfolio</h2>
                <div className={style.devider_custome}>
                    <div className={style.devider_line}></div>
                    <div className={style.devider_icon}>
                        <svg aria-hidden="true" focusable="false" data-prefix="fas" data-icon="star" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg="">
                            <path fill="rgba(44, 62, 80, 1)" d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
                        </svg>
                    </div>
                    <div className={style.devider_line}></div>
                </div>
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
