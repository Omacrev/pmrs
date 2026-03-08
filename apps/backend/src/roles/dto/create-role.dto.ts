import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({ example: 'program_manager' })
  @IsString()
  @IsNotEmpty()
  roleName: string;

  @ApiProperty({ example: 'custom' })
  @IsString()
  @IsNotEmpty()
  roleType: string;
}
