import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Message } from '../../messages/entities/message.entity';

@WebSocketGateway({ namespace: 'livechat' })
export class LivechatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket, ...args: any[]) {
    const visitorId = client.handshake.query.visitorId as string;
    if (visitorId) {
      console.log(`Livechat widget connected: ${client.id}, Visitor ID: ${visitorId}`);
      client.join(`visitor:${visitorId}`); // Join a room for this visitor
    } else {
      console.log('Livechat widget connected without visitorId, disconnecting.');
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const visitorId = client.handshake.query.visitorId as string;
    if (visitorId) {
      console.log(`Livechat widget disconnected: ${client.id}, Visitor ID: ${visitorId}`);
    }
  }

  sendMessageToVisitor(visitorId: string, message: Message) {
    this.server.to(`visitor:${visitorId}`).emit('message:new', message);
  }
}
