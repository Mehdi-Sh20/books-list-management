
import style from './Footer.module.css'

export default function Footer() {
  
  return (
    <footer className={style.footer}>
      <p>&copy;2025 by Mehdi Sh &nbsp; 
        <a href="mailto:mehdi.sh20@yahoo.com" className={style.link}>
          mehdi.sh20@yahoo.com
        </a>
      </p>
    </footer>                                              
  )
}
