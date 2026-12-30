export const PostService = async(data: any, route: string, action: string) => {
    const isFormData = data instanceof FormData;

    const response = await fetch (`${import.meta.env.VITE_API_URL}${route}.php?action=${action}`, {
        method: 'POST',
        credentials: 'include',
        headers: isFormData ? {} : { 'Content-Type': 'application/json' },
        body: isFormData ? data : JSON.stringify(data),
    })

    return await response.json();
}