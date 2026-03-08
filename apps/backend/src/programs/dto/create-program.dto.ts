import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProgramDto {
  @ApiProperty({ example: 'Diploma in Information Technology' })
  @IsString()
  @IsNotEmpty()
  programName: string;

  @ApiProperty({ example: 'DIT-2024' })
  @IsString()
  @IsNotEmpty()
  code: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  departmentId: string;

  @ApiProperty({ example: 'diploma' })
  @IsString()
  @IsNotEmpty()
  qualificationLevel: string;
}
