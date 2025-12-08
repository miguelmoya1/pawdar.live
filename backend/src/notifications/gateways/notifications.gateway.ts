import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' } })
export class NotificationsGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('join')
  handleJoin(@MessageBody() userId: string, @ConnectedSocket() client: Socket) {
    void client.join(`user_${userId}`);
  }

  notifyUser(userId: string, payload: any) {
    void this.server.to(`user_${userId}`).emit('notification', payload);
  }

  isUserConnected(userId: string): boolean {
    const room = this.server.sockets.adapter.rooms.get(`user_${userId}`);
    return !!room && room.size > 0;
  }
}
