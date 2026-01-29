import { Category } from "../../categories/entities/category.entity"
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, RelationId } from "typeorm"

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id: number
    @Column({
        type:"varchar",
        length:60,
    })
    name: string
    @Column({
        type:"varchar",
        length:120,
        default:"default.svg",
        nullable:true
    })
    image: string
    @Column({
        type:"decimal"
    })
    price: number
    @Column({
        type:"int"
    })
    inventory: number
    @ManyToOne(()=>Category)
    category: Category
    @RelationId((product: Product) => product.category)
    categoryId: number
}
