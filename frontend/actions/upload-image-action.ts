"use server"

export async function uploadProductImage(formData: FormData): Promise<string>{
    const url = `${process.env.BACKEND_URL}/products/upload-image`
    const req = await fetch(url,{
        method:"POST",
        body:formData
    })
    const json = await req.json()
    return json.secure_url
}