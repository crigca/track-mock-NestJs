import { Injectable } from '@nestjs/common';
import { CreateClienteDto } from './dto/cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private clienteRepository: Repository<Cliente>,
  ){}
  

  async findAll() :Promise<Cliente[]> {
    return this.clienteRepository.find();
  }

 async findOne(id: number):Promise<Cliente | null> {
     return this.clienteRepository.findOne({where: { id }});
  }

  update(id: number, updateClienteDto: UpdateClienteDto) {
    return `This action updates a #${id} cliente`;
  }

  remove(id: number) {
    return `This action removes a #${id} cliente`;
  }
}
