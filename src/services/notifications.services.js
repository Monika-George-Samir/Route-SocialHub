import axios from "axios";
import { BASE_URL } from "../utils/constants";

const token = localStorage.getItem('user_token');
const NOTIFICATIONS_ENDPOINT = "notifications";


 export async function getNotifications() {
    return axios.request({
        method:"GET",
        url:`${BASE_URL}/${NOTIFICATIONS_ENDPOINT}`,
        headers:{
            Authorization:`Bearer ${token}`
        },
        params:{
            // unread:"false",
            page:"1",
            limit:"10"
        }
    })
}
 export async function getUnreadNotificationsCount() {
    return axios.request({
        method:"GET",
        url:`${BASE_URL}/${NOTIFICATIONS_ENDPOINT}/unread-count`,
        headers:{
            Authorization:`Bearer ${token}`
        },
    })
}
 export async function markAsRead(notificationId) {
    return axios.request({
        method:"PATCH",
        url:`${BASE_URL}/${NOTIFICATIONS_ENDPOINT}/${notificationId}/read`,
        headers:{
            Authorization:`Bearer ${token}`
        },
    })
}
 export async function markAllAsRead() {
    return axios.request({
        method:"PATCH",
        url:`${BASE_URL}/${NOTIFICATIONS_ENDPOINT}/read-all`,
        headers:{
            Authorization:`Bearer ${token}`
        },
    })
}