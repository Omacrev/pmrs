import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateApplicationDto {
  @ApiProperty({ example: 'approved', required: false })
  @IsOptional()
  @IsString()
  applicationStatus?: string;
}
