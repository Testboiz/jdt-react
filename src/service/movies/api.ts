import API from "../api";
import type { ResponseData } from "./types";



export async function getPopularMovies() {
    try {
        const response = await API.get("movie/popular");
        console.log(response);
        return response.data as ResponseData;
    } catch (error) {
        console.log("error");
        console.log(error)
    }
} 