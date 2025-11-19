import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, UseGuards, } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
    constructor( private readonly userService: UsersService) {}

    @Post()
    @HttpCode(201)
    async create(@Body() dto: CreateUserDto){
        const user =  await this.userService.create(dto);
        return user;
    }
    

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    getprofile(@Req() req: any){
        return req.user;
    }

}
