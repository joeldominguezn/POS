import { BadRequestException, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { CreateCouponDto } from './dto/create-coupon.dto';
import { UpdateCouponDto } from './dto/update-coupon.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Coupon } from './entities/coupon.entity';
import { Between, FindManyOptions, Repository } from 'typeorm';
import { endOfDay, isAfter, isValid, parseISO, startOfDay } from 'date-fns';
import { ApplyCouponDto } from './dto/apply-coupon.dto';

@Injectable()
export class CouponsService {
  constructor(
    @InjectRepository(Coupon)
    private readonly couponRepository: Repository<Coupon>
  ){}
  create(createCouponDto: CreateCouponDto) {
    return this.couponRepository.save(createCouponDto);
  }

  findAll(expirationDate?: string) {
    const options : FindManyOptions<Coupon> = {
      order: {
        expirationDate: "ASC"
      }
    }
    if(expirationDate){
      const date = parseISO(expirationDate)
      if(!isValid(date)){
          let errors: string[] = []
          errors.push("La fecha ingresada no es válida")
          throw new BadRequestException(errors)
      }
      const start = startOfDay(date)
      const end = endOfDay(date)
      options.where = {
        expirationDate: Between(start,end)
      }
    }
    return this.couponRepository.find(options);
  }

  async findOne(id: number) {
    const coupon = await this.couponRepository.findOneBy({id})
    if(!coupon){
      let errors: string[] = []
      errors.push("El cupon no ha sido encontrado")
      throw new NotFoundException(errors)
    }
    return coupon;
  }

  async update(id: number, updateCouponDto: UpdateCouponDto) {
    const coupon = await this.findOne(id)
    Object.assign(coupon,updateCouponDto)
    return await this.couponRepository.save(coupon);
  }

  async remove(id: number) {
    const coupon = await this.findOne(id)
    await this.couponRepository.remove(coupon)
    return {messsage:`El cupon ha sido eliminado Correctamente`};
  }
  async applyCoupon(name: string){
    const coupon = await this.couponRepository.findOneBy({name})
    if(!coupon){
      throw new NotFoundException("Cupon no encontrado")
    }
    const date = new Date()
    const expirationDate = endOfDay(coupon.expirationDate)
    if(isAfter(date,expirationDate)){
      throw new UnprocessableEntityException("Cupon ya expirado")
    }
    return {message: "Cupon Válido", ...coupon}
  }
}
