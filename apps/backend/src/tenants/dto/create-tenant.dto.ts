import { IsString, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTenantDto {
  @ApiProperty({ example: 'Springfield College' })
  @IsString()
  @IsNotEmpty()
  tenantName: string;

  @ApiProperty({ example: 'SPRINGFIELD01' })
  @IsString()
  @IsNotEmpty()
  tenantCode: string;

  @ApiProperty({ example: 'college' })
  @IsString()
  @IsNotEmpty()
  tenantType: string;

  @ApiProperty({ example: 'ZA' })
  @IsString()
  @IsNotEmpty()
  country: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  regulatorRequired?: boolean;

  @ApiProperty({ example: 'standard', required: false })
  @IsOptional()
  @IsString()
  subscriptionPlan?: string;
}
