import React from 'react';
import style from './EventList.module.css';

function EventListMap({ title, activeIndex, handleDelete, handleOpenEditModal }) {
  
  return (
    <div className={style.head_card}>
      {title.map((result, index) => (
        <div
          key={result.id}
          data-index={index}
          className={`${style.card} ${activeIndex === index ? style.active : ""}`}
        >
          <h3 className={style.title}>
            <span className={style.text}>{index + 1}.&nbsp;</span>
            <span className={style.text}>{result.title}</span>
          </h3>
          <p>
            <span className={style.kind}>Genre </span>
            {result.genre.charAt(0).toUpperCase() + result.genre.slice(1)}
            <span className={style.kind}> - Publication </span>
            {result.date}
          </p>
          <button
            className={`${style.button} ${style.delete}`}
            onClick={() => handleDelete(result.id)}
            type="button"
          >
            Delete
          </button>
          <button
            className={`${style.button} ${style.edit}`}
            onClick={() => handleOpenEditModal(result)}
            type="button"
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default React.memo(EventListMap);
