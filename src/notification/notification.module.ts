import { Module } from '@nestjs/common';
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import { EmailModule } from './channels/email/email.module';
import { SmsModule } from './channels/sms/sms.module';
import { WhatsappModule } from './channels/whatsapp/whatsapp.module';

@Module({
  imports:[EmailModule,SmsModule,WhatsappModule],
  controllers: [NotificationController],
  providers: [NotificationService]
})
export class NotificationModule {}
