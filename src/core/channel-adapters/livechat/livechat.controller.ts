import { Body, Controller, HttpCode, Post, ValidationPipe } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { CreateLiveChatMessageDto } from './dto/create-live-chat-message.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Live Chat Widget')
@Controller('livechat')
export class LivechatController {
  constructor(private readonly eventEmitter: EventEmitter2) {}

  @Post('messages')
  @HttpCode(202) // Accepted
  @ApiOperation({ summary: 'Accept a new message from a live chat widget' })
  handleMessage(@Body(new ValidationPipe()) dto: CreateLiveChatMessageDto) {
    this.eventEmitter.emit('livechat.message.received', dto);
    return { status: 'received' };
  }
}
