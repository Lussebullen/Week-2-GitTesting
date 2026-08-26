interface Movie {
    id: number; 
    title: string;
    rating : number;
    genres: string[];
}

//create 4 movie objects
let m1: Movie = {
    id: 1,
    title: "The great Gatsby",
    rating: 9.3,
    genres: ["Drama"]
};

let m2: Movie = {
    id: 2,
    title: "Goldfinger",
    rating: 7.5,
    genres: ["Action"]
};

let m3: Movie = {
    id: 3,
    title: "The Dark Knight",
    rating: 9.0,
    genres: ["Action", "Crime", "Drama"]
};

let m4: Movie = {
    id: 4,
    title: "Pulp Fiction",
    rating: 8.9,
    genres: ["Action", "Crime", "Drama"]
};

//create an array of movies
let movies: Movie[] = [m1, m2, m3, m4];

function getMoviesByGenre(movies: Movie[], genre: string): string[] {

    return movies.filter(movie => movie.genres.includes(genre)).map(movie => movie.title);
}

//Action genre movies
console.log(`Action movies: ${getMoviesByGenre(movies, "Action").join(", ")}` );
//Drama genre movies
console.log(`Drama movies: ${getMoviesByGenre(movies, "Drama").join(", ")}` );
