import { IsInt, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateProductDto {
    @IsNotEmpty({message:"El nombre del producto no puede estar vacío"})
    @IsString({message:"Valor no Válido"})
    name: string
    @IsNotEmpty({message:"El precio del producto no puede estar vacío"})
    @IsNumber({maxDecimalPlaces:2},{message:"Precio del producto Inválido"})
    price: number
    @IsNotEmpty({message:"La imagen es obligatoria"})
    image: string
    @IsNotEmpty({message:"La cantidad de inventario del producto no puede estar vacío"})
    @IsInt({message:"Cantidad de inventario Inválido"})
    inventory: number
    @IsNotEmpty({message:"La categoria del producto no puede estar vacío"})
    @IsInt({message:"Categoria Inválida"})
    categoryId: number
}
