import axios from 'axios';
import { BASE_URL, COMMENTS_ENDPOISNT, POSTS_ENDPOINT } from '../utils/constants';
const token = localStorage.getItem('user_token');


export  async function getAllComments(id) {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${id}/${COMMENTS_ENDPOISNT}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params:{
        page: "1",
        limit:"10"
      }
    });
    }


export  async function addNewComment(id, data) {
    return axios.request({
      method: 'POST',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${id}/${COMMENTS_ENDPOISNT}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:data
    });
    }

export  async function deleteComment(postId, commentId) {
    return axios.request({
      method: 'DELETE',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/${COMMENTS_ENDPOISNT}/${commentId}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }


export  async function updateComment(postId, commentId,data) {
    return axios.request({
      method: 'PUT',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/${COMMENTS_ENDPOISNT}/${commentId}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:data
    });
    }

export  async function likeComment(postId, commentId) {
    return axios.request({
      method: 'PUT',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/${COMMENTS_ENDPOISNT}/${commentId}/like`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    }

export  async function getCommentReplies(postId, commentId) {
    return axios.request({
      method: 'GET',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/${COMMENTS_ENDPOISNT}/${commentId}/replies`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      params:{
        page:"1",
        limit:"10"
      }
    });
    }

export  async function createReply(postId, commentId,data) {
    return axios.request({
      method: 'POST',
      url: `${BASE_URL}/${POSTS_ENDPOINT}/${postId}/${COMMENTS_ENDPOISNT}/${commentId}/replies`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      data:data
    });
    }

