import axios from 'axios';
import { BASE_URL, LIKES_ENDPOINT, POSTS_ENDPOINT, USERS_ENDPOINT } from '../utils/constants';
const token = localStorage.getItem('user_token');

export  async function getAllPosts() {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${POSTS_ENDPOINT}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }

export  async function getSinglePost(id) {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }


export  async function createPost(data) {
    return axios.request({
      method: 'POST',
      url: `${BASE_URL}/${POSTS_ENDPOINT}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:data
    });
    }
    
export  async function deletePost(id) {
    return axios.request({
      method: 'DELETE',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }
    

export  async function updatePost(id,data) {
    return axios.request({
      method: 'PUT',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:data
    });
    }


export  async function getPostLikes(id) {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${id}/${LIKES_ENDPOINT}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params:{
        page:"1",
        limit:"20"
      }
    });
    }

export  async function getFeedPosts() {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/feed`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params:{
        only:"following",
        limit:"20"
      }
    });
    }

export  async function getSavedPosts() {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${USERS_ENDPOINT}/bookmarks`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }
export  async function likePost(postId) {
    return axios.request({
      method: 'PUT',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/like`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }

export  async function savePost(postId) {
    return axios.request({
      method: 'PUT',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/bookmark`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }

export  async function sharePost(postId,data) {
    return axios.request({
      method: 'POST',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/share`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:data
    });
    }
    