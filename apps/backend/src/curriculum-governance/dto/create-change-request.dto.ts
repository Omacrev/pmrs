import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateChangeRequestDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty({ example: 'update' })
  @IsString()
  @IsNotEmpty()
  changeType: string;

  @ApiProperty({ example: 'Updating learning outcomes to align with industry standards' })
  @IsString()
  @IsNotEmpty()
  justification: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  proposedVersionId?: string;
}
