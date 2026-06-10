import api from "./axios";

export const getProjectTasks = async (
    projectId, 
    search = "", 
    status = "",
    page = 1
) => {

        const response = await api.get(
            `/tasks/project/${projectId}`, 
            {
                params: {
                    search,
                    status,
                    page,
                    limit : 5,
                },

            }
        );

        return response.data;
};



export const getMyTasks = async () => {

    const response =
        await api.get(
            "/tasks/my"
        );

    return response.data;
};


export const createTask =  async (taskData) => {

    const response = await api.post(
        "/tasks",
        taskData
    );

    return response.data;
}

export const updateTaskStatus = async (
    taskId,
    status
) => {

    const response = await api.put (
        `/tasks/${taskId}/status`,
        { status }
    );

    return response.data;
};

export const deleteTask = async (taskId) => {

  const response = await api.delete(
    `/tasks/${taskId}`
  );

  return response.data;
};