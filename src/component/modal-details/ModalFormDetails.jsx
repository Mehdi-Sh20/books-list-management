
import { useEffect, useState, } from 'react';
import style from './ModalFormDetails.module.css';

export default function ModalFormDetails(props) {
  const [bookTitle, setBookTitle] = useState("");
  const [dateBook, setdateBook] = useState("");
  const [genre, setGenre] = useState('');
  const [openCategory, setOpenCategory] = useState(false);

  const handlePrintBook = function(e) {
    setBookTitle(e.target.value);
  };

  const resetForm = () => {
    setBookTitle("");
    setdateBook("");
    setGenre("");
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();

    if (!bookTitle.trim()) {
      alert("The book title cannot be empty!");
      return;
    }
    if(!dateBook) {
      alert("please select a data!");
      return;
    }
    if(!genre) {
      alert("Please select a genre!");
      return;
    }

    const newBook = {            
      title: bookTitle.trim(),
      genre: genre.trim(),
      date: dateBook.trim(),
    };

    if (props.editBook) {
      props.handleEditBook({ ...newBook, id: props.editBook.id });
    } 
    else {
      props.AddBook(newBook);
    }
    resetForm();
  };

  useEffect(() => {
    if(props.editBook) {
      setBookTitle(props.editBook.title);
      setdateBook(props.editBook.date);
      setGenre(props.editBook.genre);
    }
    else {
      resetForm();
    }      
  }, [props.editBook]);


  return (

    <div className= {style.form}>
      <form className= {style.new_event_form} onSubmit={handleSubmitForm}>
        <label>
          <span className={style.lable}>Book Title</span>
          <input type="text" 
            className={style.book_name} 
            onChange={handlePrintBook} 
            value={bookTitle}
            placeholder='Title of book...'
          />
        </label>
        <label>
          <span className={style.lable}>Publication Date</span>
          <input type="date"  
            className={style.book_date} 
            onChange={(e) => {setdateBook(e.target.value)}} 
            value={dateBook}
          />
        </label>
        <div className={style.baner_select}>
          <div>
            <span>Favorite Category</span>&nbsp;
            <div className={style.select_wrapper}>
              <select className= {style.selection} 
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                onClick={() => setOpenCategory(!openCategory)}
              >
                <option value= "" hidden>Choose a genre</option>
                <option value= "action">Action</option>
                <option value= "horror">Horror</option>
                <option value= "comedy">Comedy</option>
                <option value= "drama">Drama</option>
                <option value= "thriller">Thriller</option>
                <option value= "adventure">Adventure</option>
                <option value= "romantic">Romantic</option>
                <option value= "fantasy">Fantasy</option>
                <option value= "western">Western</option>
                <option value= "teragic">Teragic</option>
            </select>
              <span className={`${style.arrow} ${openCategory ? style.rotate : ""}`}>⌄</span>
            </div>
          </div>
        </div>
        <div className={style.button_group}>
          <button className={style.sub_btn_a}>
            {props.editBook ? "Update book" : "Add book"}
          </button>
          <button type="button" 
            className={style.sub_btn_c} 
            onClick={props.handleClose}
          >
            Close
          </button>
        </div>
      </form>
    </div>
  )
}
