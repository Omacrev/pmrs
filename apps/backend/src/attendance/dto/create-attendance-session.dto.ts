import { IsString, IsNotEmpty, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAttendanceSessionDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  courseId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  cohortId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  trainerId: string;

  @ApiProperty()
  @IsDateString()
  sessionDate: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  sessionTopic?: string;
}
