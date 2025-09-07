import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

/** Localhost:3000 **/
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  public getHello(): string {
    return this.appService.getHello();
  }

/** Localhost:3000/detail **/
    @Get("detail")
  public getDetail(): string {
    return this.appService.getDetail();
  }
}
