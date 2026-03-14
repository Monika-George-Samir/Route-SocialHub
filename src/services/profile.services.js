import axios from 'axios';
import { BASE_URL, POSTS_ENDPOINT, PROFILE_ENDPOISNT, USERS_ENDPOINT } from '../utils/constants';
const token = localStorage.getItem('user_token');


export  async function getUserPosts(userId) {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${USERS_ENDPOINT}/${userId}/${POSTS_ENDPOINT}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }


export  async function getMyProfile() {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${USERS_ENDPOINT}/profile-data`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }
    
export  async function getProfileInfo(userId) {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${USERS_ENDPOINT}/${userId}/${PROFILE_ENDPOISNT}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }

