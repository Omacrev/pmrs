import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePolicyDto {
  @ApiProperty({ example: 'Academic Integrity Policy' })
  @IsString()
  @IsNotEmpty()
  policyTitle: string;

  @ApiProperty({ example: 'academic' })
  @IsString()
  @IsNotEmpty()
  policyCategory: string;
}
