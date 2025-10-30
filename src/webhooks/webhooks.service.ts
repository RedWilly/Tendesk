import { Injectable } from '@nestjs/common';
import { QueueService } from '../queue/queue.service';

@Injectable()
export class WebhooksService {
  constructor(private readonly queueService: QueueService) {}

  handleIncomingWebhook(channelId: string, payload: any) {
    this.queueService.addJob({ channelId, payload });
  }
}
