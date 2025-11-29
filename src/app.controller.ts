import { BadRequestException, Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello() {
    return this.appService.getHello();
  }

  @Post()
  postHello() {
    throw new BadRequestException('Post Hello World!');
  }

  @Get('/error')
  getError() {
    throw new Error('Test 500 Error');
  }
}
