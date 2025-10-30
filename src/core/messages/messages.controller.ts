import { Controller, Post, Body, UseGuards, Request } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { SenderType } from './entities/message.entity';

@UseGuards(JwtAuthGuard)
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  @Post()
  create(@Body() createMessageDto: CreateMessageDto, @Request() req) {
    createMessageDto.senderId = req.user.agentId;
    createMessageDto.senderType = SenderType.AGENT;
    return this.messagesService.create(createMessageDto);
  }
}
