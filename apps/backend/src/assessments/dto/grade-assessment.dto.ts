import { IsString, IsNotEmpty, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GradeAssessmentDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  assessmentId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @ApiProperty({ example: 85 })
  @IsNumber()
  score: number;

  @ApiProperty({ example: 'A', required: false })
  @IsOptional()
  @IsString()
  grade?: string;
}
