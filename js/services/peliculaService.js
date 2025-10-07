const API_URL = 'http://10.10.0172:8080/api/products';
 
export async function getProducts(page = 0, size = 10){
    const res = await fetch (`${API_URL}/getAllProducts?page=${page}&size=${size}`);
    if (!res.ok) {
        // Lanza error si falla la carga inicial
        throw new Error(`Error fetching products: ${res.statusText}`);
    }
    return res.json();
}
 
export async function createProduct(data){
    const res = await fetch (`${API_URL}/newProduct`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
    });
    // CORRECCIÓN: Si la respuesta no es exitosa (código 2xx), lanza un error.
    if (!res.ok) {
        throw new Error(`Error al crear pelicula. Estado: ${res.status}`);
    }
}
 
export async function updateProduct(id, data){
    const res = await fetch(`${API_URL}/updateProduct/${id}`,{
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    // CORRECCIÓN: Si la respuesta no es exitosa, lanza un error.
    if (!res.ok) {
        throw new Error(`Error al actualizar pelicula ${id}. Estado: ${res.status}`);
    }
}
 
export async function deleteProduct(id){
    const res = await fetch (`${API_URL}/deleteProduct/${id}`, { method: 'DELETE'});
    // CORRECCIÓN: Si la respuesta no es exitosa, lanza un error.
    if (!res.ok) {
        throw new Error(`Error al eliminar pelicula ${id}. Estado: ${res.status}`);
    }
}