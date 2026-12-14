import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get('health') // GET /api/v1/health
  health() {
    return { success: true, message: 'Hotel Booking API is running' };
  }
}