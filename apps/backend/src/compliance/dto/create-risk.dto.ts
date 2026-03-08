import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRiskDto {
  @ApiProperty({ example: 'Data breach risk' })
  @IsString()
  @IsNotEmpty()
  riskTitle: string;

  @ApiProperty({ example: 'data_security' })
  @IsString()
  @IsNotEmpty()
  riskCategory: string;

  @ApiProperty({ example: 'medium' })
  @IsString()
  @IsNotEmpty()
  likelihood: string;

  @ApiProperty({ example: 'high' })
  @IsString()
  @IsNotEmpty()
  impact: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  mitigationPlan?: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  ownerId: string;
}
