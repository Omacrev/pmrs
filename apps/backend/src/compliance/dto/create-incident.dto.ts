import { IsString, IsNotEmpty, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateIncidentDto {
  @ApiProperty({ example: 'safety' })
  @IsString()
  @IsNotEmpty()
  incidentType: string;

  @ApiProperty({ example: 'high' })
  @IsString()
  @IsNotEmpty()
  severity: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  assignedTo?: string;

  @ApiProperty()
  @IsDateString()
  occurredAt: string;
}
