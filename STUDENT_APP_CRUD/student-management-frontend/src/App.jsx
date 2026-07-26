import { useEffect, useState } from "react";
import api from "./services/api";

function App() {

  // Store books from backend
  const [books, setBooks] = useState([]);

  useEffect(() => {

    api.get("/books")
      .then((response) => {

        console.log(response.data);

        // Save backend data into state
        setBooks(response.data);

      })
      .catch((error) => {

        console.log(error);

      });

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>Student Management System</h1>

      <h2>Book List</h2>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>

        <thead>

          <tr>
            <th>S.No</th>
            <th>Title</th>
            <th>Author</th>
            <th>Price</th>
          </tr>

        </thead>

        <tbody>

          {books.map((book, index) => (

            <tr key={book._id}>

              <td>{index + 1}</td>

              <td>{book.title}</td>

              <td>{book.author}</td>

              <td>{book.price}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default App;