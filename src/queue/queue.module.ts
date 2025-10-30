import { Module } from '@nestjs/common';
import { QueueService } from './queue.service';
import { ChannelAdaptersModule } from '../core/channel-adapters/channel-adapters.module';

@Module({
  imports: [ChannelAdaptersModule],
  providers: [QueueService],
  exports: [QueueService],
})
export class QueueModule {}
