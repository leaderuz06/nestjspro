import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './user.schema';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
    constructor(@InjectModel(User.name) private userModule: Model<User>) {}

    async create(dto: CreateUserDto){
        const isExist = await this.userModule.findOne({email: dto.email})
        if(isExist) throw new ConflictException('User with this email already exist');
        const user = await this.userModule.create(dto);
        return user;
    }
}
