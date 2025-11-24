import { IsString, IsNotEmpty, IsEmail, IsEnum } from 'class-validator';
import { Role } from 'src/enums/roles.enum';

export class RegisterUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsEnum(Role)
  role: Role = Role.Student;
}
