import { IsString, IsNotEmpty, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAssessmentDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty({ example: 'Mid-term Exam' })
  @IsString()
  @IsNotEmpty()
  assessmentName: string;

  @ApiProperty({ example: 'exam' })
  @IsString()
  @IsNotEmpty()
  assessmentType: string;

  @ApiProperty({ example: 0.3 })
  @IsNumber()
  weight: number;

  @ApiProperty()
  @IsDateString()
  dueDate: string;
}
