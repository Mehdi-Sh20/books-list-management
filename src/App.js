
// function App() {
//   console.log("App rendered");

//   return (
//     <div>
//       <h1>Hello World</h1>
//     </div>
//   );
// }

// export default App;




import "./App.css";
import HeaderTitle from "./component/title/header-title/HeaderTitle";
import { useRef } from "react";
import Footer from "./component/footer/Footer";
import BookListManager from "./component/Book-List-Manager/BookListManager";

function App() {
  const titleRef = useRef();

  return (
    <div className="full_wrapper">
      <HeaderTitle ref={titleRef} />
      <div className="main-box">
        <BookListManager titleRef={titleRef} />
      </div>
      <Footer />
    </div>
  );
}

export default App;
