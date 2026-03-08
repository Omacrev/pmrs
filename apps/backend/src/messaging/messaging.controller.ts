import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { MessagingService } from './messaging.service';
import { CreateThreadDto } from './dto/create-thread.dto';
import { SendMessageDto } from './dto/send-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TenantId } from '../common/decorators/tenant.decorator';
import { CurrentUser, CurrentUserPayload } from '../common/decorators/current-user.decorator';

@ApiTags('messaging')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('messaging')
export class MessagingController {
  constructor(private readonly messagingService: MessagingService) {}

  @Post('threads')
  @ApiOperation({ summary: 'Create message thread' })
  createThread(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: CreateThreadDto,
  ) {
    return this.messagingService.createThread(tenantId, dto, user.userId);
  }

  @Get('threads')
  @ApiOperation({ summary: 'List my threads' })
  findAllThreads(@TenantId() tenantId: string, @CurrentUser() user: CurrentUserPayload) {
    return this.messagingService.findAllThreads(tenantId, user.userId);
  }

  @Get('threads/:id')
  @ApiOperation({ summary: 'Get thread with messages' })
  findOneThread(@TenantId() tenantId: string, @Param('id') id: string) {
    return this.messagingService.findOneThread(tenantId, id);
  }

  @Post('messages')
  @ApiOperation({ summary: 'Send message' })
  sendMessage(
    @TenantId() tenantId: string,
    @CurrentUser() user: CurrentUserPayload,
    @Body() dto: SendMessageDto,
  ) {
    return this.messagingService.sendMessage(tenantId, dto, user.userId);
  }
}
