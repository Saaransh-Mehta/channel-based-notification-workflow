import { Injectable } from '@nestjs/common';

@Injectable()
export class EmailService {
    async sendEmail(){
        return "Email is sent"
    }
}
