
import { useState, useEffect } from "react";
import style from "./HandleBookListShow.module.css";

export default function HandleBookListShow({ children, listRef }) {
  const [showTitle, setShowTitle] = useState(true);
  const [message, setMessage] = useState("📚 Continue Add book to wishlist");

  const handleHideAndShow = () => {
    const nextState = !showTitle;
    setShowTitle(nextState);
    setMessage(nextState ? "📚 Continue Add book to wishlist" : "⚠️ The book list is now hidden!👁");
  };

  useEffect(() => {
    if (showTitle) {
      setMessage("📚 Continue Add book to wishlist");
    }
  }, [showTitle]);

  return (
    <div>
      {message && (
        <p className={showTitle ? style.message_show : style.message_hide}>
          {message}
        </p>
      )}
      <button onClick={handleHideAndShow} 
        className={`${style.btn_state} ${showTitle ? style.btn_hide : style.btn_show}`}>
        {showTitle ? "Hide" : "Show"}
      </button>
      <div className={style.list_wrapper} ref={listRef}>
        <div className={showTitle ? style.show_list : style.hide_list}>
          {children}
        </div>
      </div>
    </div>
  );
}
