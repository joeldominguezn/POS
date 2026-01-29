import { Product } from "../../products/entities/product.entity";
import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn, RelationId } from "typeorm";

@Entity()
export class Category {
    @PrimaryGeneratedColumn()
    id: number
    @Column({
        type:"varchar",
        length:60,
    })
    name: string
    @OneToMany(()=>Product, (product)=>product.category,{cascade:true})
    products: Product[]
}
