import { Body, Controller, HttpCode, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { dot } from 'node:test/reporters';
import { SignupDto } from './dto/signup.dto/signup.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor( private readonly authService: AuthService) {}

    @Post('signup')
    @HttpCode(201)
    async signUp(@Body() dto: SignupDto) {
        return this.authService.signUp(dto);
    }

    @Post('login')
    @HttpCode(200)
    async login(@Body() dto: LoginDto){
        return this.authService.login(dto);
    }

    @Post('refresh')
    @HttpCode(200)
    async refresh(@Body('refreshToken') refreshToken: string){
        return this.authService.refreshTokens(refreshToken);
    }

   
}



