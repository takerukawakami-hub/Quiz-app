import style from "./Display.module.css"

interface DisplayProps{
    children:any
}

//下記の型指定は、戻り値の型を指定する場所。
export default function Display({children}:DisplayProps) {
  return (
    <div className={style.display}>
        {children}
    </div>
  )
}
