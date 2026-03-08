import { IsString, IsNotEmpty, IsOptional, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateThreadDto {
  @ApiProperty({ example: 'direct' })
  @IsString()
  @IsNotEmpty()
  threadType: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  relatedModule?: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  relatedRecordId?: string;

  @ApiProperty({ example: 'private' })
  @IsString()
  @IsNotEmpty()
  visibilityScope: string;

  @ApiProperty({ type: [String], required: false })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  participantIds?: string[];
}
