import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateNotificationDto {
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: 'New Assessment Due' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Your mid-term exam is due in 3 days' })
  @IsString()
  @IsNotEmpty()
  body: string;

  @ApiProperty({ example: 'in_app' })
  @IsString()
  @IsNotEmpty()
  channel: string;
}
