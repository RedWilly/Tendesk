import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { SenderType } from './entities/message.entity';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@ApiTags('Messages')
@UseGuards(JwtAuthGuard)
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  @ApiOperation({ summary: 'Send a new message as an agent' })
  create(@Body() createMessageDto: CreateMessageDto, @Request() req) {
    createMessageDto.senderId = req.user.agentId;
    createMessageDto.senderType = SenderType.AGENT;
    return this.messagesService.create(createMessageDto);
  }
}
