import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, FindManyOptions, Repository } from 'typeorm';
import { Transaction, TransactionContents } from './entities/transaction.entity';
import { Product } from '../products/entities/product.entity';
import { endOfDay, isValid, parseISO, startOfDay } from 'date-fns';
import { CouponsService } from '../coupons/coupons.service';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(Transaction)
    private readonly transactionRepository: Repository<Transaction>,
    @InjectRepository(TransactionContents)
    private readonly transactionContentRepository: Repository<TransactionContents>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
    private readonly couponService: CouponsService
  ){}

  async create(createTransactionDto: CreateTransactionDto) {
    await this.productRepository.manager.transaction(async (transactionEntityManager) => {
      const transaction = new Transaction()
      const total = createTransactionDto.contents.reduce((total, item) => total + item.quantity * item.price,0)
      transaction.total = total

      if(transaction.coupon){
        const coupon = await this.couponService.applyCoupon(createTransactionDto.coupon)
        const discount = (coupon.percentage / 100) * total
        transaction.discount = discount
        transaction.coupon = coupon.name
        transaction.total -= discount
      }

      await transactionEntityManager.save(transaction)

      for(const contents of createTransactionDto.contents){
        const product = await transactionEntityManager.findOneBy(Product,{id: contents.productId})

        const errors: string[] = []
        if(!product) {
          errors.push(`El producto id ${contents.productId} no esta registrado`)
          throw new NotFoundException(errors)
        }
        if(contents.quantity > product.inventory){ 
          errors.push(`El articulo ${product.name} excede la cantidad disponible`)
          throw new BadRequestException(errors)
        }

        product.inventory -= contents.quantity
        const transactionContent = new TransactionContents()
        transactionContent.price = contents.price
        transactionContent.quantity = contents.quantity
        transactionContent.product = product
        transactionContent.transaction = transaction

        await transactionEntityManager.save(transactionContent)
      }
    })
    return {message:'Venta Realizada Correctamente'};
  }

  async findAll(transactionDate?: string) {
    const options: FindManyOptions<Transaction> = {
      relations: {
        contents:true
      }
    }
    if(transactionDate){
      const date = parseISO(transactionDate)
      if(!isValid(date)){
        let errors: string[] = []
        errors.push("La fecha ingresada no es válida")
        throw new BadRequestException(errors)
      }
      const start = startOfDay(date)
      const end = endOfDay(date)
      options.where = {
        transactionDate: Between(start,end)
      }
    }
    return await this.transactionRepository.find(options);
  }

  async findOne(id: number) {
    const transaction = await this.transactionRepository.findOne({
      where:{
        id
      },
      relations:{
        contents:true
      }
    })
    if(!transaction){
      let errors: string[] = []
      errors.push("Transacción no Encontrada")
      throw new NotFoundException(errors)
    }
    return transaction;
  }
  /*
  update(id: number, updateTransactionDto: UpdateTransactionDto) {
    return `This action updates a #${id} transaction`;
  }*/

  async remove(id: number) {
    const transaction = await this.findOne(id)
    for(const contents of transaction.contents){
      const product = await this.productRepository.findOneBy({id: contents.product.id})
      const errors : string[] = []
      if(!product){
        errors.push(`No se encontro la referencia al producto`)
        throw new NotFoundException(errors)
      }
      product.inventory += contents.quantity
      const transactionContent = await this.transactionContentRepository.findOneBy({id:contents.id})
      if(!transactionContent) {
        errors.push(`No se encontro la referencia al contenido ${contents.id} de la transaccion ${id}`)
        throw new NotFoundException(errors)
      }
      await this.transactionContentRepository.remove(transactionContent)
    }
    await this.transactionRepository.remove(transaction)
    return {message:"Se a Eliminado Correctamente la Transacción"};
  }
}
