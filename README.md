
# 📚 Books List Management App

## 🔷🔹 Description

A responsive application built with **React** for managing a list of books.

Users can **add, view, edit, and delete books** through an interactive interface powered by a local API.

This project demonstrates practical React concepts, including component architecture, asynchronous data handling, state management, and reusable components.

---

## ⚡ Features

* Fetch and display books from a local API
* Add new books via a modal form
* Edit existing book details
* Delete books from the list
* Toggle book list visibility (Show / Hide)
* Loading indicator during data fetching
* Error handling for API requests
* Dynamic status messages (add / edit / delete)
* Fully responsive design (tablet & mobile-friendly)
* Automatic UI updates using React state
* Keyboard navigation using arrow keys with active book highlighting
---

### 🛠 Technologies Used

* **React (v18.3.1)**
* **JavaScript (ES6+)**
* **CSS Modules**
* **Fetch API**
* **JSON Server (v1.0.0-beta.3)**

---

### 🔗 Project Demo

View the Project Demo

[▶️ Watch the Book List Management Application in Action (YouTube)](https://youtu.be/UCHBwZax5_s)

---

### 🔹 Project Structure

```
books-list-management/
│
├── public/
│   └── index.html
├── data/
│   └── db.json
├── images/
├── src/
│   ├── component/
│   │   ├── Book-List-Manager/
│   │   ├── event-item-list/
│   │   ├── events-list-btn-notifications/
│   │   ├── keyboard-nav-list/
│   │   ├── modalBox/
│   │   ├── modal-details/
│   │   ├── footer/
│   │   └── title/
│   │       └── header-title/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

### ⚙️ Installation & Setup

#### 🔹 Environment Versions

| Tool          | Version  |
| ------------- | -------- |
| Node.js       | v22.12.0 |
| React         | 18.3.1   |
| React DOM     | 18.3.1   |
| react-scripts | 5.0.1    |

---

#### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Mehdi-Sh20/books-list-management.git
cd books-list-management
npm install
```

---

#### 2️⃣ Run JSON Server (Local API)

```bash
npx json-server --watch data/db.json --port 3000
```

---

#### 3️⃣ Start the React App

```bash
npm run dev
```

> 🔹 Run JSON Server and the React application in two separate terminals.
> JSON Server uses port `3000`, while React runs on port `3001`
> if port `3000` is already occupied.

| Purpose | Address |
|---|---|
| React application | `http://localhost:3001/` |
| JSON Server API | `http://localhost:3000/books` |

---

### 🌐 API Endpoint

```
http://localhost:3001/books
```

---

### 🔷 Key React Concepts Demonstrated

#### 🔹 State Management

Using `useState` to manage UI and application data.

#### 🔹 Side Effects

Using `useEffect` for data fetching and synchronization.

#### 🔹 Async/Await

Handling asynchronous API calls in a clean and readable way.

#### 🔹 Error Handling

Using `try/catch` for safe API operations.

#### 🔹 Conditional Rendering

Rendering UI based on:

* Loading state
* Error state
* Empty data
* Success messages

#### 🔹 Component Communication

Using:

* `forwardRef`
* `useImperativeHandle`

To enable interaction between components (e.g., triggering notifications).

---

### 🔄 Application Flow

1. Books are fetched from the API
2. A loading spinner is displayed during data fetching
3. Users can:

   * Add a new book (via modal)
   * Edit an existing book
   * Delete a book
4. After each action:

   * A success message is displayed
   * The UI updates automatically

---

### 🔄 API Operations

The application communicates with JSON Server using the Fetch API.

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Fetch books | GET | `/books` |
| Add book | POST | `/books` |
| Update book | PUT | `/books/:id` |
| Delete book | DELETE | `/books/:id` |

---

### 🔹 UI Behavior

* Loading spinner during API requests
* Empty state message when no books exist
* Feedback notifications after user actions
* Fully responsive design for mobile devices

---

### 🔹 Author

Developed as a React learning project, focusing on:

* Component architecture
* Asynchronous data handling
* UI/UX development
* State management

---

### 📸 Screenshots

#### Desktop Views
![Books List](images/books-list.jpg)
---
![Book List](images/books-list-add-notification.jpg)
---
![Delete Book](images/notification-delete-item.jpg)
---
![Modal View](images/modal-dropdown-category.png)
---
![Hidden Book List Notification](images/hidden-list-nptification.jpg)
---
#### Responsive Views

![Tablet View - Books List](images/responsive-tablet-books-list.jpg)
---
![Tablet View - Modal](images/responsive-tablet-modal.jpg)
---
![Mobile View - Books List](images/responsive-mobile-book-list.jpg)
---
![Mobile View - Modal](images/responsive-mobile-modal.jpg)

