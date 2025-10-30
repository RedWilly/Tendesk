import { Controller, Post, Param, Body, HttpCode } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';

@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post(':channelId')
  @HttpCode(200)
  handleWebhook(@Param('channelId') channelId: string, @Body() payload: any) {
    this.webhooksService.handleIncomingWebhook(channelId, payload);
  }
}
