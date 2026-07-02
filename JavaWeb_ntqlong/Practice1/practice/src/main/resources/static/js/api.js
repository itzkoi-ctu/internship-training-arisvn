export const api =  async (url, options = {}) => {
    const response = await fetch(url, options);
    if(response.status === 401){
        window.location.href = "/login";
        return;
    }

    return response;
}