import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://127.0.0.1:8000/api/books/'

function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)

  // Form state
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [year, setYear] = useState('')

  // UPDATE state
  const [editingBookId, setEditingBookId] = useState(null)

  // Message state
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // READ - Get all books
   useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load books.')
        }

        return response.json()
      })
      .then((data) => {
        setBooks(data)
        setLoading(false)
      })
      .catch((error) => {
        setError(error.message)
        setLoading(false)
      })
  }, [])


  // CREATE or UPDATE
  const handleSubmit = (event) => {
    event.preventDefault()

    setMessage('')
    setError('')

    // Basic validation
    if (!title || !author || !year) {
      setError('Please complete all fields.')
      return
    }

    const bookData = {
      title: title,
      author: author,
      year: Number(year)
    }

    // UPDATE
    if (editingBookId !== null) {
      fetch(`${API_URL}${editingBookId}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(bookData)
      })
        .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to update the book.')
        }

        return response.json()
      })
      .then((updatedBook) => {
          setBooks(
            books.map((book) =>
              book.id === editingBookId ? updatedBook : book
            )
          )

        setTitle('')
        setAuthor('')
        setYear('')
        setEditingBookId(null)

        setMessage('Book updated successfully.')
      })
      .catch((error) => {
        setError(error.message)
      })

    return
  }

  // CREATE
    fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(bookData)
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to create the book.')
        }

        return response.json()
      })
      .then((newBook) => {
        setBooks([...books, newBook])

        setTitle('')
        setAuthor('')
        setYear('')

        setMessage('Book added successfully.')
      })
      .catch((error) => {
        setError(error.message)
      })
  }

  // Start editing
  const handleEdit = (book) => {
    setEditingBookId(book.id)
    setTitle(book.title)
    setAuthor(book.author)
    setYear(book.year)

    setMessage('')
    setError('')
  }

  // Cancel editing
  const handleCancel = () => {
    setEditingBookId(null)
    setTitle('')
    setAuthor('')
    setYear('')
    setMessage('')
    setError('')
  }

  // DELETE
  const handleDelete = (bookId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this book?'
    )

    if (!confirmed) {
      return
    }

    setMessage('')
    setError('')

    fetch(`${API_URL}${bookId}/`, {
      method: 'DELETE'
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to delete the book.')
        }

        setBooks(
          books.filter((book) => book.id !== bookId)
        )

        setMessage('Book deleted successfully.')
      })
      .catch((error) => {
        setError(error.message)
      })
  }

  // Loading screen
  if (loading) {
    return <h1>Loading books...</h1>
  }

  // Main application
  return (
    <div className="app">

      <h1>📚 Book Library</h1>

      <p className="subtitle">
        React + Django REST Framework + PostgreSQL
      </p>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* FORM */}
      <div className="form-container">

        <h2>
          {editingBookId !== null
            ? 'Edit Book'
            : 'Add a New Book'}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Book title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <input
            type="text"
            placeholder="Author"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
          />

          <input
            type="number"
            placeholder="Year"
            value={year}
            onChange={(event) => setYear(event.target.value)}
          />

          <div className="form-buttons">

            <button type="submit">
              {editingBookId !== null
                ? 'Update Book'
                : 'Add Book'}
            </button>

            {editingBookId !== null && (
              <button
                type="button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}

          </div>

        </form>

      </div>

      {/* BOOK LIST */}
      <div className="books-container">

        <h2>Books ({books.length})</h2>

        {books.map((book) => (

          <div className="book-card" key={book.id}>

            <h3>{book.title}</h3>

            <p>
              <strong>Author:</strong> {book.author}
            </p>

            <p>
              <strong>Year:</strong> {book.year}
            </p>

            <div className="book-buttons">

              <button
                onClick={() => handleEdit(book)}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(book.id)}
              >
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default App