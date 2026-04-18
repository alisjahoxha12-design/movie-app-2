function Detail({ selected, closeDetail }) {
    return (
 <section className="">
            <div className="absolute bottom-30 left-0">
                <h2>{selected.Title}</h2>
                <span>{selected.Year}</span>
                <p className="rating">
                    Rating: {selected.imdbRating}
                </p>

                <div className="about">
                    <p>{selected.Plot}</p>
                </div>
                <button
                    className="bg-red-600 p-2 rounded-full absolute top-50 left-30"
                    onClick={closeDetail}
                >
                    Close
                </button>
            </div>
        </section>
    );
}

export default Detail;