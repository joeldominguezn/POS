import { IsNotEmpty, IsString } from "class-validator";

export class CreateCategoryDto {
    @IsNotEmpty({message:"El nombre no debe ir vacío"})
    @IsString({message:"Valor no Válido"})
    name: string
}
