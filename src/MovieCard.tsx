import Detail from "./Detail"
import { useState } from "react";
import axios from "axios";
  
const MovieCard = ({ movie }) => {
 const [state, setState] = useState({
        s: "sherlock",
        results: [],
        selected: {},
    });

    const apiurl =
        "https://www.omdbapi.com/?apikey=a2526df0";

   

    const openDetail = (id) => {
        axios(apiurl + "&i=" + id).then(({ data }) => {
            let result = data;

            setState((prevState) => {
                return { ...prevState, selected: result };
            });
        });
    };

    const closeDetail = () => {
        setState((prevState) => {
            return { ...prevState, selected: {} };
        });
  };
    return(
        <div className="text-white grid grid-cols-2 gap-2 bg-black">
     
            <a
                    className="relative group absolute top-19"
                    href="##"
                >
                     <img className="h-auto max-w-full rounded-lg object-cover 
                                  group-hover:opacity-10 w-full " src={movie.Poster !== 'N/A' ? movie.Poster : "https://via.placeholder.com/400"} alt={movie.Title} />
       
                        <div>
                            {/* Hidden content */}
                            <div
                                className="transition-all transform 
                                translate-y-0 opacity-0 
                                group-hover:opacity-1000
                                group-hover: translate-y-0
                                "
                            >
                               <button className="absolute bottom-95 left-25 rounded-full p-2 bg-red-600 " 
                            onClick={() =>
                                openDetail(movie.imdbID)
                            }>Iformation</button>
                                         
             

               
       {typeof state.selected.Title !=
                "undefined" ? (
                    <Detail
                        selected={state.selected}
                        closeDetail={closeDetail}
                    />
                ) : (
                    false
                )}
                            
                
                 {/* End of hidden content */}
                        </div>
                </div>

  

 
                </a>
        </div>
    )
}
export default MovieCard;