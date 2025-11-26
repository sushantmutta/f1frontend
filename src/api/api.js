import axios from "axios";

export const API_BASE_URL = "http://127.0.0.1:8000";

export const API_ROUTES = {
  SESSION: {
    LOAD: `${API_BASE_URL}/session/load`,
    LOAD_RACE: `${API_BASE_URL}/telemetry/load_race`,
    SAVE_DRIVER: `${API_BASE_URL}/session/save_driver`,
    FETCH_FULL: `${API_BASE_URL}/session/fetch_full`,
  },
  TELEMETRY: {
    LIST: `${API_BASE_URL}/telemetry/list`,
    READ: (filename) => `${API_BASE_URL}/telemetry/read/${filename}`,
    SUMMARY: (filename) => `${API_BASE_URL}/telemetry/summary/${filename}`,
  },
  AI: {
    QA: `${API_BASE_URL}/ai/qa`,
    CHART: `${API_BASE_URL}/ai/chart`,
    STRATEGY: `${API_BASE_URL}/ai/strategy`,
  },
  UPLOAD: {
    PARQUET: `${API_BASE_URL}/upload/parquet`,
  },
  MODEL: {
    TRAIN: `${API_BASE_URL}/model/train_dummy`,
    PREDICT: `${API_BASE_URL}/model/predict`,
  },
};

const api = axios.create({
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;

// Session
export const fetchFullSession = ({ year, event, driver, session_type }) =>
  api.get(API_ROUTES.SESSION.FETCH_FULL, {
    params: { year, event, driver, session_type },
  });

export const loadSession = ({ year, event, session_type }) =>
  api.post(API_ROUTES.SESSION.LOAD, { year, event, session_type });

export const loadRace = ({ year, event, session_type }) =>
  api.post(API_ROUTES.SESSION.LOAD_RACE, { year, event, session_type });

export const saveDriver = (payload) =>
  api.post(API_ROUTES.SESSION.SAVE_DRIVER, payload);

// AI
export const askQA = (query) =>
  api.post(API_ROUTES.AI.QA, { query });

export const askStrategy = (payload) =>
  api.post(API_ROUTES.AI.STRATEGY, payload);

export const askChart = (query) =>
  api.post(API_ROUTES.AI.CHART, { query });

// Upload
export const uploadParquet = (formData) =>
  api.post(API_ROUTES.UPLOAD.PARQUET, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// Model
export const predictWear = (features) =>
  api.post(API_ROUTES.MODEL.PREDICT, { features });
