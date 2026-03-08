import { Module } from '@nestjs/common';
import { CurriculumGovernanceService } from './curriculum-governance.service';
import { CurriculumGovernanceController } from './curriculum-governance.controller';

@Module({
  controllers: [CurriculumGovernanceController],
  providers: [CurriculumGovernanceService],
  exports: [CurriculumGovernanceService],
})
export class CurriculumGovernanceModule {}
