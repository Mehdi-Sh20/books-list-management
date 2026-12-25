
import style from './Title.module.css';

export default function Title(props) {
  let messageTypeColor = style.default;
  
  if(props.subtitle === "*Book Added successfully to the list*") {
    messageTypeColor = style.success;
  }
  
  if(props.subtitle === "*Notice: Book deleted from the list*") {
    messageTypeColor = style.delete;
  }

  if(props.subtitle === "*Edit: Book name updated successfully*") {
    messageTypeColor = style.edit;
  }

  return (
    <div className= {style.titleHead}>
      <h1 className={style.title_list}>
        {props.title}
      </h1>
      <h2 className={`${style.subtitle} ${messageTypeColor}`}>
        {props.subtitle}
      </h2> 
    </div>
  )
}
