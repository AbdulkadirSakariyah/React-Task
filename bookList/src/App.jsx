function App() {

  return (
    <>
     <div className="wrapper">
	    <header>
	    	<div className="page-banner">
	    		<h1 className="title"> Book Collections</h1>
          <p>Books</p>
          <form className ="search-books">
            <input type="text" name = "search" placeholder="Search books..." />
          </form>
	    	</div>
	    </header>
	    <div className ="book-list">
	    	<h2 className ="title">Books to Read</h2>
	    	<ul>
	    		<li>
	    			<span className="name">Name of the Wind</span>
	    			<span className="delete">delete</span>
	    		</li>
	    		<li>
	    			<span className="name">The Wise Man's Fear</span>
	    			<span className="delete">delete</span>
	    		</li>
	    		<li>
	    			<span className="name">Kafka on the Shore</span>
	    			<span className="delete">delete</span>
	    		</li>
	    		<li>
	    			<span className="name">The Master and the Margarita</span>
	    			<span className="delete">delete</span>
	    		</li>
	    	</ul>
	    </div>
	    <form className = "add-book">
		<input className="book-name" type="text" placeholder="Add a book..." />
	    	<button>Add</button>
	    </form>

    </div>
    </>
  )
}

export default App
