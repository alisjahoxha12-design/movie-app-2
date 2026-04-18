import './App.css'
import { useState } from 'react';
import './App.css';
import MovieCard from './MovieCard.tsx';

const API_URL = 'https://omdbapi.com/?apikey=fe2f6c44';

function App() {
               const [movies, setMovies] = useState([]);
    const [searchTerm, setSearchTerm] = useState([]);
    const searchMovies = async (title) => {
        const response = await fetch(`${API_URL}&s=${title}`);
        const data = await response.json();
        setMovies(data.Search);
    }
    return (
    <div className='bg-black bg-cover min-h-screen'>
    <div className='place-items-center'>
      <h1 className='text-center text-white text-6xl absolute top-3'>Movie App</h1>

<div className="mb-3 md:w-96 ">
                <div className="relative mb-4 flex w-full flex-wrap items-stretch">
                    <input
                        type="search"
                        className="relative m-0 -mr-0.5 top-20 block w-[1px] min-w-0 flex-auto rounded-full border  border-red-600 bg-transparent bg-clip-padding px-3 py-[0.25rem] text-base font-normal leading-[1.6] text-white outline-none transition duration-200 ease-in-out focus:z-[3] focus:border-primary focus:text-white focus:shadow-[inset_0_0_0_1px_rgb(59,113,202)] shadow-red-600 focus:outline-none dark:border-red-600 dark:text-white dark:placeholder:text-neutral-200 dark:focus:border-primary"
                        placeholder="Search"
                        aria-label="Search"
                        aria-describedby="button-addon1" onChange={(e) => { setSearchTerm(e.target.value) }}/>

                    {/* <!--Search button--> */}
                   
                    <button
                        className="relative z-[2] top-20 flex items-center rounded-full bg-red-600 px-6 py-2.5 text-xs font-medium uppercase leading-tight text-white shadow-md transition duration-150 ease-in-out hover: hover:shadow-lg focus: focus:shadow-lg focus:outline-none focus:ring-0 active:bg-primary-800 active:shadow-lg"
                        type="button"
                        id="button-addon1"
                        onClick={() => searchMovies(searchTerm)}>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-5 w-5">
                            <path
                            fill='black'
                                fillRule="evenodd"
                                d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                                clipRule="evenodd" />
                        </svg>
                    </button>
                   
                </div>

   
           
        </div>
            </div>
             {
                movies?.length > 0
                    ? (<div className="grid grid-cols-2 md:grid-cols-3 gap-5  left-90">
                        {movies.map((movie) => (
                            <MovieCard movie={movie} />
                        ))}
                    </div>) : (
                        <div className="text-center absolute bottom-200 left-0 right-0 text-white">
                            <h2>No Movies found</h2>
                        </div>
                    )
            }
</div>
  )
}

export default App
