import { useState, useMemo, useRef, useEffect } from 'react'
import Head from 'next/head'
import Image from 'next/image'

interface Movie {
  id: number
  title: string
  year: number
  genre: string[]
  rating: number
  director: string
  cast: string[]
  description: string
  poster: string
  backdrop: string
  photos: string[]
  trailer: string
  duration: string
  language: string
}

export default function MovieGallery() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [selectedYear, setSelectedYear] = useState('All')
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showPhotos, setShowPhotos] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  // Curated Movie Collection
  const movies: Movie[] = [
    {
      id: 1,
      title: "Inception",
      year: 2010,
      genre: ["Sci-Fi", "Action", "Thriller"],
      rating: 8.8,
      director: "Christopher Nolan",
      cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
      description: "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.",
      poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
        "https://image.tmdb.org/t/p/w500/8ZTVqvKDQfdemELM4hHgc7GQ5oF.jpg",
        "https://image.tmdb.org/t/p/w500/oZDRuGHhe5uY8wBqFJcJZT9kdvJ.jpg",
      ],
      trailer: "https://www.youtube.com/embed/YoHD9XEInc0",
      duration: "2h 28min",
      language: "English"
    },
    {
      id: 2,
      title: "The Dark Knight",
      year: 2008,
      genre: ["Action", "Crime", "Drama"],
      rating: 9.0,
      director: "Christopher Nolan",
      cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/nMKd63epL4nZrH0vqR7XmHpXUZr.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/8b5i4w3NwP5qyY5qJ5q5q5q5q5.jpg",
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
      ],
      trailer: "https://www.youtube.com/embed/EXeTwQWrcwY",
      duration: "2h 32min",
      language: "English"
    },
    {
      id: 3,
      title: "Interstellar",
      year: 2014,
      genre: ["Sci-Fi", "Drama", "Adventure"],
      rating: 8.6,
      director: "Christopher Nolan",
      cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
        "https://image.tmdb.org/t/p/w500/8ZTVqvKDQfdemELM4hHgc7GQ5oF.jpg",
      ],
      trailer: "https://www.youtube.com/embed/zSWdZVtXT7E",
      duration: "2h 49min",
      language: "English"
    },
    {
      id: 4,
      title: "The Matrix",
      year: 1999,
      genre: ["Sci-Fi", "Action"],
      rating: 8.7,
      director: "Lana Wachowski, Lilly Wachowski",
      cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
      description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
      poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/fNG7l7Xzrt3COwCzCkzVrJqj8xT.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
      ],
      trailer: "https://www.youtube.com/embed/vKQi3bBA1y8",
      duration: "2h 16min",
      language: "English"
    },
    {
      id: 5,
      title: "Spirited Away",
      year: 2001,
      genre: ["Animation", "Adventure", "Family"],
      rating: 8.6,
      director: "Hayao Miyazaki",
      cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
      description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
      poster: "https://image.tmdb.org/t/p/w500/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/bSXfU4dwZyBA1vMmXvejdRX1vuI.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
      ],
      trailer: "https://www.youtube.com/embed/ByXuk9QqQkk",
      duration: "2h 5min",
      language: "Japanese"
    },
    {
      id: 6,
      title: "Parasite",
      year: 2019,
      genre: ["Drama", "Thriller"],
      rating: 8.6,
      director: "Bong Joon Ho",
      cast: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong"],
      description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
      poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
      ],
      trailer: "https://www.youtube.com/embed/5xH0HfJHsaY",
      duration: "2h 12min",
      language: "Korean"
    },
    {
      id: 7,
      title: "Avengers: Endgame",
      year: 2019,
      genre: ["Action", "Adventure", "Sci-Fi"],
      rating: 8.4,
      director: "Anthony Russo, Joe Russo",
      cast: ["Robert Downey Jr.", "Chris Evans", "Mark Ruffalo"],
      description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
      poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
      ],
      trailer: "https://www.youtube.com/embed/TcMBFSGVi1c",
      duration: "3h 1min",
      language: "English"
    },
    {
      id: 8,
      title: "Joker",
      year: 2019,
      genre: ["Drama", "Thriller", "Crime"],
      rating: 8.4,
      director: "Todd Phillips",
      cast: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz"],
      description: "A mentally troubled stand-up comedian embarks on a downward spiral that leads to the creation of an iconic villain.",
      poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8EkxOUk6HMNRaPG.jpg",
      backdrop: "https://image.tmdb.org/t/p/original/f5F4cBhQcZ1uKWQAKbTzF3gH4Kd.jpg",
      photos: [
        "https://image.tmdb.org/t/p/w500/6MKr3KgOLmzOP6MSuZERO41Lpkt.jpg",
      ],
      trailer: "https://www.youtube.com/embed/t433PEQGErc",
      duration: "2h 2min",
      language: "English"
    }
  ]

  // Get unique genres and years
  const allGenres = ['All', ...new Set(movies.flatMap(m => m.genre))]
  const allYears = ['All', ...Array.from(new Set(movies.map(m => m.year))).sort((a, b) => b - a)]

  // Filter movies based on search and filters
  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            movie.director.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            movie.cast.some(actor => actor.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesGenre = selectedGenre === 'All' || movie.genre.includes(selectedGenre)
      const matchesYear = selectedYear === 'All' || movie.year.toString() === selectedYear
      return matchesSearch && matchesGenre && matchesYear
    })
  }, [searchTerm, selectedGenre, selectedYear])

  // Get random movie suggestion
  const getRandomMovie = () => {
    const randomIndex = Math.floor(Math.random() * movies.length)
    setSelectedMovie(movies[randomIndex])
  }

  // Star rating component
  const StarRating = ({ rating }: { rating: number }) => {
    const fullStars = Math.floor(rating / 2)
    const hasHalfStar = (rating / 2) % 1 >= 0.5
    
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className="text-xl">
            {i < fullStars ? '⭐' : i === fullStars && hasHalfStar ? '½' : '☆'}
          </span>
        ))}
        <span className="text-gray-400 text-sm ml-2">({rating}/10)</span>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>CineGallery | Movie & Photo Collection</title>
        <meta name="description" content="Explore our curated collection of movies with stunning photos, posters, and detailed information" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-red-600">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"%3E%3Ccircle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/%3E%3C/svg%3E')] opacity-20"></div>
          <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-lg rounded-full px-4 py-2 mb-6">
              <span className="text-3xl animate-pulse">🎬</span>
              <span className="text-white font-semibold">CineGallery</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up">
              Discover Amazing
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"> Movies & Photos</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              Explore our curated collection of cinematic masterpieces with stunning visuals and detailed information
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mt-8 animate-fade-in-up animation-delay-400">
              <div className="relative">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search by title, director, or actor..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-6 py-4 pl-14 text-white placeholder-gray-300 focus:outline-none focus:border-purple-400 transition"
                />
                <span className="absolute left-5 top-1/2 transform -translate-y-1/2 text-2xl">🔍</span>
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-5 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="sticky top-0 z-40 bg-gray-900/95 backdrop-blur-lg border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex flex-wrap gap-3">
                <select
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                >
                  {allGenres.map(genre => (
                    <option key={genre} value={genre}>{genre}</option>
                  ))}
                </select>
                
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                >
                  {allYears.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                
                <button
                  onClick={getRandomMovie}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-xl text-white font-semibold hover:shadow-lg transition"
                >
                  🎲 Random Movie
                </button>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition ${viewMode === 'grid' ? 'bg-purple-600' : 'bg-gray-800 hover:bg-gray-700'}`}
                >
                  ⊞
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition ${viewMode === 'list' ? 'bg-purple-600' : 'bg-gray-800 hover:bg-gray-700'}`}
                >
                  ≡
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <p className="text-gray-400">
            Found <span className="text-purple-400 font-bold">{filteredMovies.length}</span> movies
            {searchTerm && ` matching "${searchTerm}"`}
            {selectedGenre !== 'All' && ` in ${selectedGenre}`}
            {selectedYear !== 'All' && ` from ${selectedYear}`}
          </p>
        </div>

        {/* Movie Grid/List */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {filteredMovies.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🎬</div>
              <h3 className="text-2xl text-white mb-2">No movies found</h3>
              <p className="text-gray-400">Try adjusting your search or filters</p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedGenre('All')
                  setSelectedYear('All')
                }}
                className="mt-4 px-6 py-2 bg-purple-600 rounded-xl text-white hover:bg-purple-700 transition"
              >
                Clear Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => setSelectedMovie(movie)}
                  className="group cursor-pointer bg-gray-800/50 backdrop-blur-lg rounded-2xl overflow-hidden border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-80 overflow-hidden">
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                    <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-lg rounded-full px-2 py-1 text-xs font-semibold text-yellow-400">
                      ★ {movie.rating}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white mb-1 truncate">{movie.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                      <span>{movie.year}</span>
                      <span>{movie.duration}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {movie.genre.slice(0, 2).map(g => (
                        <span key={g} className="text-xs px-2 py-1 bg-purple-600/20 text-purple-300 rounded-full">
                          {g}
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-400 text-sm line-clamp-2">{movie.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredMovies.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => setSelectedMovie(movie)}
                  className="cursor-pointer bg-gray-800/50 backdrop-blur-lg rounded-2xl border border-gray-700 hover:border-purple-500 transition-all duration-300 p-4 hover:-translate-x-1"
                >
                  <div className="flex gap-4">
                    <div className="w-24 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                      <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-white">{movie.title}</h3>
                          <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                            <span>{movie.year}</span>
                            <span>•</span>
                            <span>{movie.duration}</span>
                            <span>•</span>
                            <span>{movie.language}</span>
                          </div>
                        </div>
                        <StarRating rating={movie.rating} />
                      </div>
                      <div className="flex flex-wrap gap-2 mb-2">
                        {movie.genre.map(g => (
                          <span key={g} className="text-xs px-2 py-1 bg-purple-600/20 text-purple-300 rounded-full">
                            {g}
                          </span>
                        ))}
                      </div>
                      <p className="text-gray-400 text-sm line-clamp-2">{movie.description}</p>
                      <div className="mt-2 text-xs text-gray-500">
                        Director: {movie.director}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Movie Modal */}
        {selectedMovie && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto" onClick={() => setSelectedMovie(null)}>
            <div className="relative max-w-5xl w-full bg-gray-900 rounded-3xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
              {/* Backdrop Image */}
              <div className="relative h-64 md:h-96">
                <img src={selectedMovie.backdrop} alt={selectedMovie.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent"></div>
                <button
                  onClick={() => setSelectedMovie(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition"
                >
                  ✕
                </button>
              </div>
              
              <div className="p-6 md:p-8">
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="w-48 h-72 flex-shrink-0 rounded-xl overflow-hidden shadow-2xl -mt-20 md:-mt-32 relative z-10">
                    <img src={selectedMovie.poster} alt={selectedMovie.title} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{selectedMovie.title}</h2>
                    <div className="flex items-center gap-3 text-gray-400 mb-4">
                      <span>{selectedMovie.year}</span>
                      <span>•</span>
                      <span>{selectedMovie.duration}</span>
                      <span>•</span>
                      <span>{selectedMovie.language}</span>
                    </div>
                    
                    <StarRating rating={selectedMovie.rating} />
                    
                    <div className="flex flex-wrap gap-2 my-4">
                      {selectedMovie.genre.map(g => (
                        <span key={g} className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm">
                          {g}
                        </span>
                      ))}
                    </div>
                    
                    <p className="text-gray-300 leading-relaxed mb-4">{selectedMovie.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-purple-400 font-semibold mb-2">Director</h4>
                      <p className="text-gray-300">{selectedMovie.director}</p>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="text-purple-400 font-semibold mb-2">Cast</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedMovie.cast.map(actor => (
                          <span key={actor} className="px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300">
                            {actor}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex gap-3 mt-6">
                      <button
                        onClick={() => setShowPhotos(true)}
                        className="px-6 py-2 bg-purple-600 rounded-xl text-white font-semibold hover:bg-purple-700 transition"
                      >
                        📸 View Photos ({selectedMovie.photos.length})
                      </button>
                      <a
                        href={selectedMovie.trailer}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2 bg-red-600 rounded-xl text-white font-semibold hover:bg-red-700 transition inline-flex items-center gap-2"
                      >
                        ▶ Watch Trailer
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Photos Modal */}
        {showPhotos && selectedMovie && (
          <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={() => setShowPhotos(false)}>
            <div className="relative max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setShowPhotos(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition"
              >
                ✕
              </button>
              <h3 className="text-2xl font-bold text-white mb-4 text-center">{selectedMovie.title} - Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[80vh] overflow-y-auto p-4">
                {selectedMovie.photos.map((photo, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedPhoto(photo)}
                    className="cursor-pointer group relative aspect-video rounded-xl overflow-hidden bg-gray-800"
                  >
                    <img
                      src={photo}
                      alt={`${selectedMovie.title} scene ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <span className="text-white text-2xl">🔍</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Photo Fullscreen Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPhoto(null)}>
            <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition"
              >
                ✕
              </button>
              <img src={selectedPhoto} alt="Full size" className="w-full h-auto rounded-2xl" />
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out;
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #1f2937;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #8b5cf6;
          border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #a78bfa;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </>
  )
}