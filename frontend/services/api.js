// API service definitions
//
// This module centralises all network requests to the backend. It uses
// axios to talk to the FastAPI server. The baseURL can be changed to
// point to your backend deployment or development server.

import axios from 'axios';

// Base URL for the API. During development this defaults to localhost.
// On a device you may need to use your LAN IP address or a tunnel.
export const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create a new user
export async function createUser({ name, email, usernames = [], images = [] }) {
  const res = await api.post('/users', { name, email, usernames, images });
  return res.data;
}

// Initiate a scan for a user
export async function createScan(userId, deepScan = false) {
  const res = await api.post('/scans', { user_id: userId, deep_scan: deepScan });
  return res.data;
}

// Get all scans for a user
export async function getUserScans(userId) {
  const res = await api.get(`/users/${userId}/scans`);
  return res.data;
}

// Get a single scan by id
export async function getScan(scanId) {
  const res = await api.get(`/scans/${scanId}`);
  return res.data;
}

// Get alerts for a user
export async function getUserAlerts(userId) {
  const res = await api.get(`/users/${userId}/alerts`);
  return res.data;
}