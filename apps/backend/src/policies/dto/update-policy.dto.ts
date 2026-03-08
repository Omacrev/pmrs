import { PartialType } from '@nestjs/swagger';
import { CreatePolicyDto } from './create-policy.dto';
import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePolicyDto extends PartialType(CreatePolicyDto) {
  @ApiProperty({ required: false })
  @IsOptional()
  @IsString()
  approvalStatus?: string;
}
