import { Controller, Post, Param, Body, HttpCode } from '@nestjs/common';
import { WebhooksService } from './webhooks.service';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';

@ApiTags('Webhooks')
@Controller('webhooks')
export class WebhooksController {
  constructor(private readonly webhooksService: WebhooksService) {}

  @Post(':channelId')
  @HttpCode(200)
  @ApiOperation({ summary: 'Handle incoming webhooks from a channel' })
  @ApiParam({ name: 'channelId', description: 'The ID of the channel that is sending the webhook.' })
  handleWebhook(@Param('channelId') channelId: string, @Body() payload: any) {
    this.webhooksService.handleIncomingWebhook(channelId, payload);
  }
}
