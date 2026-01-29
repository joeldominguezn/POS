import { IsNumberString, IsOptional } from "class-validator";

export class GetQueryProductsDto {
    @IsOptional()
    @IsNumberString({},{message: "La categoria debe ser un Id"})
    category_id?: number
    @IsOptional()
    @IsNumberString({},{message: "El límite debe ser un número"})
    limit?: number
    @IsOptional()
    @IsNumberString({},{message: "El offset debe ser un número"})
    offset?: number
}