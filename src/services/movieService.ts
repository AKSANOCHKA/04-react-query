import axios from "axios";
import type { MoviesApiResponse } from "../types/movie";

const moviedbKey = import.meta.env.VITE_MOVIEDB_KEY;
export const BASE_IMG_URL = 'https://image.tmdb.org/t/p/w500';
const BASE_URL = 'https://api.themoviedb.org/3/search/movie';

interface FetchMoviesProps {
    query: string;
    page: number;
}

export async function fetchMovies({query, page}: FetchMoviesProps): Promise<MoviesApiResponse> {
    const response = await axios.get<MoviesApiResponse>(BASE_URL, {
        params: {
            query,
            include_adult: false,
            page,
            language: 'en-US',
        },
        headers: {
            Authorization: `Bearer ${moviedbKey}`
        }
    });
    return response.data;
}
