import axios from "axios";

const api = axios.create({
    baseURL:"https://bookstore-api-six.vercel.app"
});


export const postapi=()=>{
    return api.get("/api/books?amount=50")
}

export const postSingleApi=(id)=>{
    return api.get(`/api/books/${id}`)
}

