import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RecordAttendanceDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  attendanceSessionId: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  studentId: string;

  @ApiProperty({ example: 'present' })
  @IsString()
  @IsNotEmpty()
  attendanceStatus: string;

  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  remarks?: string;
}
