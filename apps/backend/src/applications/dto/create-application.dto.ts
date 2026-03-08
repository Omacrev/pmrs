import { IsString, IsNotEmpty, IsEmail, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateApplicationDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  @IsNotEmpty()
  applicantName: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  applicantEmail: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  applicantPhone?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  programId: string;
}
