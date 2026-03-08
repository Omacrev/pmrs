import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateEnrollmentDto {
  @ApiProperty({ example: 'completed', required: false })
  @IsOptional()
  @IsString()
  enrollmentStatus?: string;
}
