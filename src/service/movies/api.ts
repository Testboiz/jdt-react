import API from "../api";
import type { MovieDetail, ResponseData, ResponseVideo } from "./types";



export async function getPopularMovies() {
    try {
        const response = await API.get("movie/popular");
        return response.data as ResponseData;
    } catch (error) {
        console.log(error)
    }
} 

export async function getDetail(id : string){
    try {
        const response = await API.get(`movie/${id}`);
        return response.data as MovieDetail;
    } catch (error) {
        console.log(error)
    }
}

export async function getTrailer(id : string){
    try {
        const response = await API.get(`movie/${id}/videos`);
        return response.data as ResponseVideo;
    } catch (error) {
        console.log(error)
    }
}