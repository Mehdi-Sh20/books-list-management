
import style from './Modal.module.css';

export default function Modal(props) {

  return (
    <div className={style.modal_background}>
      <div className={style.modal} 
        style={{ color: "black", border: "5px solid", 
          borderColor: props.isOffer ? "tomato" : "#59ff88" }}
      >
        <h2>🎉30% Off This Summer🎉</h2>
        {props.children}
      </div>
    </div>
  )
}
