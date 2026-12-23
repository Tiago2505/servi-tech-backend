import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities';
import { Repository } from 'typeorm';
import { handleError } from '../common/helpers';
import { BcryptAdapter } from '../common/config';

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ){}

  async create(createUserDto: CreateUserDto) {

    try {

      const {password, ...properties} = createUserDto;

      const user = await this.userRepository.findOne({where:{email: properties.email}});

      if(user) throw new ConflictException(`user with email: ${properties.email} already exists`);

      const passwordHashed = BcryptAdapter.hash(password);

      const newUser = this.userRepository.create({
        ...properties,
        password: passwordHashed
      });

      await this.userRepository.save(newUser);

      return properties;
      
    } catch (error) {
      handleError(error);
    }
  }

  async findAll() {

    try {
      const users = await this.userRepository.find({
        select: {
          id: true, 
          name: true,
          phone: true,
          email: true,
          isActive: true,
          createdAt: true
        }
      });
      
      return users;
    } catch (error) {
      handleError(error);
    }

  }

  async findByEmail(email: string){
    try {
      const user = await this.userRepository.findOne({where: {email}});
      
      if(!user) throw new NotFoundException(`user with email: ${email} not found`);

      return user;
    } catch (error) {
      handleError(error);
    }
  }

  async findById(id: number) {
    try {
      const user = await this.userRepository.findOne({where: {id}});

      if(!user) throw new NotFoundException(`user with id: ${id} not found`);

      const {password, ...properties} = user;

      return properties;
    } catch (error) {
      handleError(error);
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {

    try {
      await this.findById(id);
  
      await this.userRepository.update(id, updateUserDto);
  
      const user = await this.findById(id);
  
      return user;
    } catch (error) {
      handleError(error);
    }

  }

  async remove(id: number) {
    try {
      await this.findById(id);

      await this.userRepository.update(id, {
        isActive: false
      });

      return this.findById(id);

    } catch (error) {
      handleError(error);
    }
  }
}
