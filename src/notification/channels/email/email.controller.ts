import { Controller, Post } from '@nestjs/common';
import { EmailService } from './email.service';

@Controller('notification/email')
export class EmailController {
    constructor(private readonly emailService:EmailService){}
    @Post('send')
    async sendTestEmail(){
        return this.emailService.sendEmail()
    }
}
