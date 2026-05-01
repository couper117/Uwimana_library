import React, { useState } from 'react'
import BookList from './BookList'
import './App.css'

function App() {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [summary, setSummary] = useState('')
  const [books, setBooks] = useState([])
  const [errors, setErrors] = useState({ title: '', author: '', summary: '' })
  const [editingId, setEditingId] = useState(null)

  const validate = () => {
    const newErrors = { title: '', author: '', summary: '' }
    let hasError = false

    if (!title.trim()) {
      newErrors.title = 'Title is required.'
      hasError = true
    }
    if (!author.trim()) {
      newErrors.author = 'Author is required.'
      hasError = true
    }
    if (!summary.trim()) {
      newErrors.summary = 'Summary is required.'
      hasError = true
    } else if (summary.trim().length < 10) {
      newErrors.summary = 'Summary must be at least 10 characters.'
      hasError = true
    }

    setErrors(newErrors)
    return !hasError
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    if (editingId !== null) {
      setBooks(books.map((book) =>
        book.id === editingId
          ? { ...book, title: title.trim(), author: author.trim(), summary: summary.trim() }
          : book
      ))
      setEditingId(null)
    } else {
      const newBook = {
        id: Date.now(),
        title: title.trim(),
        author: author.trim(),
        summary: summary.trim(),
      }
      setBooks([newBook, ...books])
    }

    setTitle('')
    setAuthor('')
    setSummary('')
    setErrors({ title: '', author: '', summary: '' })
  }

  const handleEdit = (book) => {
    setEditingId(book.id)
    setTitle(book.title)
    setAuthor(book.author)
    setSummary(book.summary)
    setErrors({ title: '', author: '', summary: '' })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (id) => {
    setBooks(books.filter((book) => book.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setTitle('')
      setAuthor('')
      setSummary('')
      setErrors({ title: '', author: '', summary: '' })
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setTitle('')
    setAuthor('')
    setSummary('')
    setErrors({ title: '', author: '', summary: '' })
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="header-title">Uwimana's Library</h1>
        <p className="header-subtitle">A personal collection of books</p>
      </header>

      <main className="main">
        <section className="form-section">
          <h2 className="section-title">
            {editingId !== null ? 'Edit Book' : 'Add a New Book'}
          </h2>

          <form className="form-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="label" htmlFor="title">Book Title</label>
              <input
                id="title"
                className={`input ${errors.title ? 'input-error' : ''}`}
                type="text"
                placeholder="e.g. Things Fall Apart"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              {errors.title && <p className="error-msg">{errors.title}</p>}
            </div>

            <div className="form-group">
              <label className="label" htmlFor="author">Author</label>
              <input
                id="author"
                className={`input ${errors.author ? 'input-error' : ''}`}
                type="text"
                placeholder="e.g. Chinua Achebe"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
              {errors.author && <p className="error-msg">{errors.author}</p>}
            </div>

            <div className="form-group">
              <label className="label" htmlFor="summary">Summary</label>
              <textarea
                id="summary"
                className={`input textarea ${errors.summary ? 'input-error' : ''}`}
                placeholder="Write a short summary of the book..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                rows={4}
              />
              {errors.summary && <p className="error-msg">{errors.summary}</p>}
            </div>

            <div className="form-actions">
              <button className="add-btn" type="submit">
                {editingId !== null ? 'Save Changes' : '+ Add to Library'}
              </button>
              {editingId !== null && (
                <button className="cancel-btn" type="button" onClick={handleCancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="list-section">
          <div className="list-header">
            <h2 className="section-title">My Collection</h2>
            {books.length > 0 && (
              <span className="book-count">
                {books.length} {books.length === 1 ? 'book' : 'books'}
              </span>
            )}
          </div>
          <BookList books={books} onEdit={handleEdit} onDelete={handleDelete} />
        </section>
      </main>

      <footer className="footer">
        <span>Every book is a world</span>
      </footer>
    </div>
  )
}

export default App
