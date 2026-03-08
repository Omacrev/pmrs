import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReviewDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  changeRequestId: string;

  @ApiProperty({ example: 'academic_reviewer' })
  @IsString()
  @IsNotEmpty()
  reviewerRole: string;

  @ApiProperty({ example: 'approved' })
  @IsString()
  @IsNotEmpty()
  decision: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  comments?: string;
}
