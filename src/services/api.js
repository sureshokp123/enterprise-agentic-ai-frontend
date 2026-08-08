import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:8000",
});

export const sendQuestion = async (question) => {
    const response = await API.post("/chat", {
        question,
    });

    return response.data;
};

export const approveRequest = async (state, approved) => {
    const response = await API.post("/approve", {
        state,
        approved,
    });

    return response.data;
};