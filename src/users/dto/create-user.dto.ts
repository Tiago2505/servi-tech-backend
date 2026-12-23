import { IsNotEmpty, IsString, Matches } from 'class-validator';
import { REGEX } from '../../common/regex';
export class CreateUserDto {


    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    phone: string;
    
    @IsString()
    @IsNotEmpty()
    email: string;

    @IsNotEmpty()
    @IsString()
    @Matches(REGEX.PASSWORD)
    password: string;


}
