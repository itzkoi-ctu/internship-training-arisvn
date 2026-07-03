 const api =  async (url, options = {}) => {
    const response = await fetch(url, options);
    if(response.status === 401){
        window.location.replace("/login");
        throw new Error("Unauthorized");
    }

    return response;
}