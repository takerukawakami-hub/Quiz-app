import style from './Button.module.css'
export default function Button({children}:any) {
  return (
    <button className={style.button} type='button'>
        <span className={style.buttonInner}>{children}</span>
    </button>
  )
}
