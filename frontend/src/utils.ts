export function formatCurrency(amount: number) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount)
}


export function isValidPage(value: number) {
    if (value == null) {
        return false;
    }

    if (typeof value !== 'number' && isNaN(value)) {
        return false;
    }
    if (value <= 0) {
        return false;
    }

    if (!Number.isInteger(value)) {
        return false;
    }

    return true;
}

export function getImagePath(image: string){
    const cloudinaryBaseUrl = 'https://res.cloudinary.com'
    if(image.startsWith(cloudinaryBaseUrl)){
        return image
    }
    if(process.env.BACKEND_URL) return `${process.env.BACKEND_URL}/img/${image}`
    return `${process.env.NEXT_PUBLIC_API_URL}/img/${image}`
}

export const isAvailable = (inventory: number) =>  inventory > 0