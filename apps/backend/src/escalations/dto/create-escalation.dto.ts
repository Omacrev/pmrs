import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEscalationDto {
  @ApiProperty({ example: 'attendance' })
  @IsString()
  @IsNotEmpty()
  sourceModule: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  sourceRecordId: string;

  @ApiProperty({ example: 'trainer' })
  @IsString()
  @IsNotEmpty()
  currentLevel: string;

  @ApiProperty({ example: 'medium', required: false })
  @IsOptional()
  @IsString()
  priority?: string;
}
