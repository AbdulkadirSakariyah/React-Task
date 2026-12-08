import styles from "./booklist.module.css"
import mockData from "./mockData"
import { useState, useEffect } from "react"


const BookList = () => {

	const [books, setBooks] = useState([]);

	console.log(books);

	useEffect(() => {
		const fetchBooks = async () => {
			try {
				const response = await mockData();
				setBooks(response.books);
			}catch (error) {
				console.log("Error fetching books:", error);
			}
		}
		fetchBooks();
	}, []);

    return (
        <div className= {styles.wrapper}>
	    <header>
	    	<div className={styles.pageBanner}>
	    		<h1 className={styles.title}> Book Collections</h1>
          <p>Books</p>
          <form className="searchBooks">
            <input type="text" name = "search" placeholder="Search books..." />
          </form>
	    	</div>
	    </header>
	    <div className={styles.bookList}>
	    	<h2 className={styles.title}>Books to Read</h2>
	    	<ul>
	    		{/* <li>
	    			<span className={styles.name}>Name of the Wind</span>
	    			<span className={styles.delete}>delete</span>
	    		</li> */}
				{
				  books.map((book) => (
					<li>
						<span className={styles.name}>{book}</span>
						<span className={styles.delete}>delete</span>
					</li>
				  ))
				}
	    	</ul>
	    </div>
	    <form className= {styles.addBook}>
		<input className= {styles.bookName} type="text" placeholder="Add a book..." />
	    	<button>Add</button>
	    </form>

    </div>
    )
}

export default BookList;