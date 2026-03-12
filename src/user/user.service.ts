import { ConflictException, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "src/entities/user.entity";
import { IsNull, Repository } from "typeorm";
import { NotFoundException } from "@nestjs/common";
import { PaginationDto } from "./dto/pagination.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>
    ) {}

    /* GET METHODS */
    async findUserByEmail(email: string): Promise<User> {
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) throw new NotFoundException(`User with email ${email} not found`);
        return user;
    }

    async findUserById(id: number): Promise<User> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) throw new NotFoundException(`User with id ${id} not found`);
        // if (!user) throw new HttpException(`User with id ${id} not found`, HttpStatus.NOT_FOUND);
        return user;
    }

    async findAll(paginationDto: PaginationDto): Promise<User[]> {
        return this.userRepository.find({ 
                where: {
                deletedAt: IsNull()
            },
            order: {id: "ASC"},
            skip: (paginationDto.page - 1) * paginationDto.limit,
            take: paginationDto.limit
        });
    }


    /* POST METHODS */
    async create(user: CreateUserDto): Promise<User> {
        const existingUser = await this.userRepository.findOneBy({ email: user.email });
        if (existingUser) throw new ConflictException('Email already in use'); 
        
        const hashedPassword = await bcrypt.hash(user.password, 10);
        const newUser = this.userRepository.create({...user, password: hashedPassword});
        return this.userRepository.save(newUser);
    }

    async update(id: number, user: UpdateUserDto): Promise<User> {
        const userToUpdate = await this.findUserById(id);
        Object.assign(userToUpdate, user);
        return this.userRepository.save(userToUpdate);
    }

    async remove(id: number): Promise<User> {
        const user = await this.findUserById(id);
        user.deletedAt = new Date();
        // TODO: think about user activeness status like isActive: boolean
        return this.userRepository.save(user);
        // return this.userRepository.delete({ id });
    }

    async restore(id: number): Promise<User> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) throw new NotFoundException(`User with id ${id} not found`);
        if (!user.deletedAt) throw new HttpException(`User with id ${id} is not deleted`, HttpStatus.BAD_REQUEST);
        user.deletedAt = null;
        return this.userRepository.save(user);
    }
}