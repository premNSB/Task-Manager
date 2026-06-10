import api from "./axios";

export const getMyProjects = async () => {
    const response = await api.get(
        "/projects/my"
    );

    return response.data;
};

export const createProject = async (projectData) => {

    const response = await api.post(
        "/projects",
        projectData
    );

    return response.data;
};

export const getProjectById = async (id) => {

    const response = await api.get(
        `/projects/${id}`
    );

    return response.data;
};

export const addMembers = async (projectId, members) => {

    const response = await api.put(
        `/projects/${projectId}/members`,
        {members}
    );

    return response.data;

};

export const getProjectActivities =
  async (projectId) => {

    const res =
      await api.get(
        `/projects/${projectId}/activity`
      );

    return res.data;

};
