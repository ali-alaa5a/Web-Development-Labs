
import { useState } from 'react'
import './App.css'

function App() {
  const [movies, setMovies] = useState([])
  const [title, setTitle] = useState('')
  const [review, setReview] = useState('')
  const [rating, setRating] = useState(5)

  function addMovie() {
    if (title.trim() === '') return

    const movie = {
      id: Date.now(),
      title: title,
      review: review,
      rating: Number(rating)
    }

    setMovies([...movies, movie])
    setTitle('')
    setReview('')
    setRating(5)
  }

  function removeMovie(id) {
    setMovies(movies.filter(movie => movie.id !== id))
  }

  return (
    <div className="container">
      <h1>Movie Watchlist</h1>

      <input
        placeholder="Movie name"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your review"
        value={review}
        onChange={e => setReview(e.target.value)}
      />

      <select
        value={rating}
        onChange={e => setRating(Number(e.target.value))}
      >
        <option value="1">1 Star</option>
        <option value="2">2 Stars</option>
        <option value="3">3 Stars</option>
        <option value="4">4 Stars</option>
        <option value="5">5 Stars</option>
      </select>

      <button onClick={addMovie}>Add Movie</button>

      <h2>My Movies</h2>

      {movies.map(movie => (
        <div className="movie" key={movie.id}>
          <h3>{movie.title}</h3>
          <p>{movie.review}</p>
          <p>{'⭐'.repeat(movie.rating)}</p>
          <button onClick={() => removeMovie(movie.id)}>
            Remove
          </button>
        </div>
      ))}

      <p className="student">
        Ali Alaa Ayad - 23p0296
      </p>
    </div>
  )
}

export default App
