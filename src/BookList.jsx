import React from 'react'
import './BookList.css'

function BookCard({ book, index, onEdit, onDelete }) {
  return (
    <article className="book-card">
      <div className="book-card-top">
        <div>
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">by {book.author}</p>
        </div>
        <span className="book-badge">#{index + 1}</span>
      </div>
      <p className="book-summary">{book.summary}</p>
      <div className="book-actions">
        <button className="edit-btn" onClick={() => onEdit(book)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(book.id)}>Delete</button>
      </div>
    </article>
  )
}

function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📚</div>
        <p className="empty-title">Your library is empty</p>
        <p className="empty-sub">Add your first book above to start your collection.</p>
      </div>
    )
  }

  return (
    <ul className="book-list">
      {books.map((book, index) => (
        <li key={book.id}>
          <BookCard book={book} index={index} onEdit={onEdit} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )
}

export default BookList
