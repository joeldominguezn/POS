import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { FindManyOptions, Repository } from 'typeorm';
import { Category } from '../categories/entities/category.entity';
import { UploadImageDto } from './dto/upload-image.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>
  ){}
  async create(createProductDto: CreateProductDto) {
    const category = await this.categoryRepository.findOneBy({id: createProductDto.categoryId})
    if(!category) {
      let errors: string[] = []
      errors.push("Categoria no Válida")
      throw new NotFoundException(errors)
    }
    return this.productRepository.save({
      ...createProductDto,
      category
    })
  }

  async findAll(categoryId: number | null, limit: number, offset: number) {
    const options: FindManyOptions<Product> = {
      relations: {
        category:true
      },
      order: {
        id:"DESC"
      }
    }
    if(categoryId){
      options.where = {
        category:{
          id:categoryId
        }
      }
    }
    if(limit){
      options.take = limit
    }
    if(offset){
      options.skip = offset
    }
    const [product,total] = await this.productRepository.findAndCount(options);
    return {
      product,
      total
    }
  }

  async findOne(id: number) {
    const product = await this.productRepository.findOne({where:{id},relations:{category:true}})
    if(!product) throw new NotFoundException("Producto no encontrado")
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const product = await this.findOne(id)
    Object.assign(product,updateProductDto)
    if(updateProductDto.categoryId){
      const category = await this.categoryRepository.findOneBy({id: updateProductDto.categoryId})
      if(!category) {
        let errors: string[] = []
        errors.push("Categoria no Válida")
        throw new NotFoundException(errors)
      }
    }
    return await this.productRepository.save(product)
  }

  async remove(id: number) {
    const product = await this.findOne(id)
    await this.productRepository.remove(product)
    return "Producto eliminado Correctamente";
  }
}
