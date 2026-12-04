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
                <div className={style.form_container}>
                    <form className={style.form}>
                        <div className={style.input_div}>
                            <input class={style.input_form} id="name" type="text" name="name" />
                            <label for="name">Full name</label>
                        </div>
                        <div className={style.input_div}>
                            <input class={style.input_form} id="email" type="email" name="email" />
                            <label for="email">Email address</label>
                        </div>
                        <div className={style.input_div}>
                            <input class={style.input_form} id="phone" type="tel" name="phone" />
                            <label for="phone">Phone number</label>
                        </div>
                        <div className={style.input_div}>
                            <textarea class={style.input_form} id="messsage" name="text" style={{height: "10rem"}}></textarea>
                            <label for="message">Message</label>
                        </div>
                        <button class={style.btn_primary} id="submitButton" type="submit">Send</button>
                    </form>
                </div>
            </div>
        </section>
  )
}
