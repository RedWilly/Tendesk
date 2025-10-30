import { Body, Controller, HttpCode, Post, ValidationPipe } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { CreateLiveChatMessageDto } from './dto/create-live-chat-message.dto';

@Controller('livechat')
export class LivechatController {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  @Post('messages')
  @HttpCode(202) // Accepted
  handleMessage(@Body(new ValidationPipe()) dto: CreateLiveChatMessageDto) {
    this.eventEmitter.emit('livechat.message.received', dto);
    return { status: 'received' };
  }
}
