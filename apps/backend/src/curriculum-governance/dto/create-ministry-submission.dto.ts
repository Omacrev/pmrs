import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMinistrySubmissionDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  changeRequestId: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  ministryReferenceNo?: string;
}
