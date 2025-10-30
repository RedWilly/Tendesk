import { Module } from '@nestjs/common';
import { OutboundService } from './outbound.service';
import { ChannelAdaptersModule } from '../core/channel-adapters/channel-adapters.module';

@Module({
  imports: [ChannelAdaptersModule],
  providers: [OutboundService],
})
export class OutboundModule {}
