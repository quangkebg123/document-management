import { apiClient } from "./axios";

export interface GetScreensParams {
  page: number;
  pageSize: number;
  keyword?: string;
  status?: string;
  category?: string;
}

export const documentListApi = {
  getScreens: async (params: GetScreensParams) => {
    console.log(params, "params");
    const { data } = await apiClient.get("/documents");

    return data;
  },

  getById: async (id: string) => {
    const res = await apiClient.get(`/documents/${id}`);
    return res.data;
  },

  create: async (body: any) => {
    const res = await apiClient.post("/documents", body);
    return res.data;
  },

  update: async (id: string, body: any) => {
    const res = await apiClient.put(`/documents/${id}`, body);
    return res.data;
  },

  delete: async (id: string) => {
    const res = await apiClient.delete(`/documents/${id}`);
    return res.data;
  },
};
