//login .. register api
import axios from "axios";
import { BASE_URL, USERS_ENDPOINT } from "../utils/constants";

const token = localStorage.getItem('user_token');

export  async function changePassword(data) {
    return axios.request({
      method: 'PATCH',
      url: `${BASE_URL}/${USERS_ENDPOINT}/change-password`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:data,
    });
    }


export  async function uploadProfilePhoto(image) {
    return axios.request({
      method: 'PUT',
      url: `${BASE_URL}/${USERS_ENDPOINT}/upload-photo`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:image,
    });
    }


export  async function followUser(userId) {
    return axios.request({
      method: 'PUT',
      url: `${BASE_URL}/${USERS_ENDPOINT}/${userId}/follow`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }

export  async function getSuggestedUsers() {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${USERS_ENDPOINT}/suggestions`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params:{
        limit:"5"
      }
    });
    }


