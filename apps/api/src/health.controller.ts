import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  getHealth() {
    return {
      status: 'ok',
      service: 'one2click-api',
      timestamp: new Date().toISOString(),
    };
  }
}
