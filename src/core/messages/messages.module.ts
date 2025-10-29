import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './entities/message.entity';
import { ConversationsModule } from '../conversations/conversations.module';
import { EventsModule } from '../../events/events.module';
import { MessagesService } from './messages.service';

@Module({
  imports: [TypeOrmModule.forFeature([Message]), ConversationsModule, EventsModule],
  providers: [MessagesService],
  exports: [MessagesService],
})
export class MessagesModule {}
