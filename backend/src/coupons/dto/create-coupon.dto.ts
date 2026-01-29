import { IsDateString, IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator"

export class CreateCouponDto {
    @IsNotEmpty({message:"El nombre no puede ir vacío"})
    @IsString()
    name: string
    @IsNotEmpty({message:"El porcentaje no puede ir vacío"})
    @IsInt({message:"El porcentaje debe ser un numero entre 1 y 100"})
    @Max(100,{message:"El descuento máximo es 100"})
    @Min(1,{message: "El descuento minímo es de 1"})
    percentage: number
    @IsNotEmpty({message: "La fecha de expiración es obligatoria"})
    @IsDateString({},{message: "Fecha no Válida"})
    expirationDate: Date
}
