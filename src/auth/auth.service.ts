import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from 'src/modules/users/user.schema';
import { SignupDto } from './dto/signup.dto/signup.dto';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';



@Injectable()
export class AuthService {
    constructor(@InjectModel(User.name) private userModel: Model<User>,
    private readonly jwtService: JwtService) {}

    async signUp(dto: SignupDto): Promise<User | null> {
        const hasUser = await this.userModel.findOne({email: dto.email});
        if(hasUser) throw new ConflictException('User with this email already exists');
        const hashedPass = await bcrypt.hash(dto.password, 12);
        const user = await this.userModel.create({
            name: dto.name,
            email: dto.email.toLowerCase(),
            password: hashedPass,
        })
        return user;
        
    }

    private async generateTokens(user: any){
        const payload = { id: user._id, email: user.email };
        const accessToken = await this.jwtService.signAsync(payload, {expiresIn: '15m'})
        const refreshToken = await this.jwtService.signAsync(payload, {expiresIn: '7d'});
        return { accessToken, refreshToken,};
    }

    async login(dto: LoginDto){
        const user = await this.userModel.findOne({email: dto.email}).select('+password');
        if(!user) throw new UnauthorizedException('User not found');
        const isPass = await bcrypt.compare(dto.password, user.password);
        if(!isPass) throw new UnauthorizedException('Incorrect password');
        const tokens = await this.generateTokens(user);
        const hashedRefresh = await bcrypt.hash(tokens.refreshToken, 12)
        user.refreshToken = hashedRefresh;
        await user.save();
        return { user, ...tokens };
    }

    async refreshTokens(refreshToken: string){
        if(!refreshToken) throw new UnauthorizedException('No refresh token provided');
        try {
            const payload = await this.jwtService.verify(refreshToken);
            const user = await this.userModel.findById(payload.id).select('+refreshToken');
            if(!user || !user.refreshToken) throw new UnauthorizedException('User not found');
            const isValid = await bcrypt.compare(refreshToken, user.refreshToken);
            if(!isValid) throw new UnauthorizedException('Invalid refresh token');
            const tokens = await this.generateTokens(user);
            const newHashed = await bcrypt.hash(tokens.refreshToken, 12);
            user.refreshToken = newHashed;
            await user.save();
            return tokens;
        } catch (err) {
            throw new UnauthorizedException('Invalid refresh token');
        }
    }
}
