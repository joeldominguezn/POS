import { IsNotEmpty, IsString } from "class-validator";

export class ApplyCouponDto{
    @IsNotEmpty({message: "El nombre del cupon no puede ir vacío"})
    @IsString()
    name: string
}