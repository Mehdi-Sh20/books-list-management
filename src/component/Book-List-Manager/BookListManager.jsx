
import { useEffect, useState, useRef } from "react";
import Modal from "../modalBox/Modal";
import ModalFormDetails from "../modal-details/ModalFormDetails";
import HandleBookListShow from "../events-list-btn-notifications/HandleBookListShow";
import EventListMap from '../event-item-list/EventListMap';
import useKeyboardNavigation from "../keyboard-nav-list/useKeyboardNavigation";
import style from "./BookListManager.module.css";

export default function BookListManager({ titleRef }) {
  const [title, setTitle] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [, setControlMode] = useState("keyboard");
  const listRef = useRef(null);    
  const { activeIndex, setActiveIndex } = useKeyboardNavigation(title.length || 0 , setControlMode);
  const [editBook, setEditBook] = useState(null);  

  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    const fetchAllBooks = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch("http://localhost:3000/books");

        if (!response.ok) {
          throw new Error("Failed to fetch books!");
        }

        const data = await response.json();
        setTitle(data);
      } 
      catch (error) {
        setError(error.message);
        console.error("Error Fetch Data: ", error);
      } 
      finally {
        setIsLoading(false);
      }
    };
    fetchAllBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/books/${id}`, { 
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete book!");
      }

      setTitle(prev => (
        prev.filter(book => book.id !== id)
      ));

      titleRef.current?.showDeleteMessage();
    } 
    catch (error) {
      console.error("Error Delete: ", error);
    }
  };

  const handleAddBooks = async (newBook) => {
    try {
      const res = await fetch("http://localhost:3000/books", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(newBook),
      });

      if (!res.ok) {
        throw new Error("Failed to add book!");
      }

      const saved = await res.json();
      setTitle(prev => (
        [...prev, saved]
      ));

      setShowModal(false);
      titleRef.current?.showSuccessMessage();

      setTimeout(() => {
        listRef.current?.scrollTo({
          top: listRef.current.scrollHeight,
          behavior: "smooth"
        });
      }, 0);
    } 
    catch (error) {
      console.error("Error Add Book: ", error);
    }
  };

  const handleOpenEditModal = (book) => {
    setEditBook(book);
    setShowModal(true);
  };

  const handleEditBook = async (updatedBook) => {
    try{
      const resData = await fetch(`http://localhost:3000/books/${updatedBook.id}`, {
        method: "PUT",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify(updatedBook)
      });

      if(!resData.ok) {
        throw new Error("Failed to fetch data!");
      }

      const Data = await resData.json();
      setTitle((prev) => (
        prev.map(book => (
          book.id === updatedBook.id ? Data : book
        ))
      )); 

      setEditBook(null);
      setShowModal(false);
      titleRef.current?.showEditMessage();
    }
    catch(error) {
      console.log("Error Edit: ", error);
    }
  };

useEffect(() => {
  if (activeIndex === -1 || title.length === 0) return; 

  const container = listRef.current;
  if (!container) return;

  const activeItem = container.querySelector(`[data-index="${activeIndex}"]`);
  if (activeItem) {
    activeItem.scrollIntoView({ behavior: "auto", block: "center" });
  }
}, [activeIndex, title.length]);

useEffect(() => {
  if (title.length > 0 && activeIndex === -1) {
    setActiveIndex(0);
  }
}, [title.length, activeIndex, setActiveIndex]);

  return (
    <div>
      <HandleBookListShow listRef={listRef}>
        {isLoading && (
          <div className={style.wait_mark}>
            <div className={style.sign}></div>
            <p className={style.load}>Wait for load books...</p>
          </div>
        )}
        {error && <p className={style.nothing}>{error}</p>}
        {!isLoading && !error && title.length === 0 && (
          <p className={style.nothing}>📚 The book list is empty, Please add a book.</p>
        )}
        {!isLoading && !error && title.length > 0 && activeIndex >= 0 && (
          <EventListMap
            title={title}
            activeIndex={activeIndex}
            handleDelete={handleDelete}
            handleOpenEditModal={handleOpenEditModal}
          />
        )}
      </HandleBookListShow>
      {showModal && (
        <Modal handleClose={() => setShowModal(false)} 
          isOffer={false}
        >
          <ModalFormDetails key={editBook ? editBook.id : "new"}
            AddBook={handleAddBooks} 
            handleClose={() => (setShowModal(false))}
            editBook={editBook}
            handleEditBook={handleEditBook} 
          />
        </Modal>
      )}
      <div className={style.event}>
        <button className={style.btn} 
          onClick={() => {
            setShowModal(true);
            setEditBook(null);
          }}
        >
          Add book
        </button>
      </div>
    </div>
  );
}
