import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateDepartmentDto {
  @ApiProperty({ example: 'Information Technology' })
  @IsString()
  @IsNotEmpty()
  departmentName: string;

  @ApiProperty({ example: 'academic' })
  @IsString()
  @IsNotEmpty()
  departmentType: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  parentDepartmentId?: string;
}
