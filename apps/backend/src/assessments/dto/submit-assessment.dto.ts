import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SubmitAssessmentDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  assessmentId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  submissionUrl?: string;
}
