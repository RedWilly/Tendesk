import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Customer } from './entities/customer.entity';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private readonly customersRepository: Repository<Customer>,
  ) {}

  create(createCustomerDto: CreateCustomerDto): Promise<Customer> {
    const customer = this.customersRepository.create(createCustomerDto);
    return this.customersRepository.save(customer);
  }

  findAll(): Promise<Customer[]> {
    return this.customersRepository.find();
  }

  findOne(id: string): Promise<Customer | null> {
    return this.customersRepository.findOneBy({ id });
  }

  findOneByPlatformIdentifier(platform: string, identifier: string): Promise<Customer | null> {
    return this.customersRepository
      .createQueryBuilder('customer')
      .where("customer.platformIdentities @> :platformIdentity", {
        platformIdentity: [{ platform, identifier }],
      })
      .getOne();
  }

  async update(id: string, updateCustomerDto: UpdateCustomerDto): Promise<Customer | null> {
    const customer = await this.findOne(id);
    if (!customer) {
      return null;
    }

    // Merge the incoming data into the fetched customer entity
    this.customersRepository.merge(customer, updateCustomerDto);

    return this.customersRepository.save(customer);
  }

  async remove(id: string): Promise<void> {
    await this.customersRepository.delete(id);
  }
}
