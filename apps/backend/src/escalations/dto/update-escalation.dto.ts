import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateEscalationDto {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  currentLevel?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  escalationStatus?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  priority?: string;
}
