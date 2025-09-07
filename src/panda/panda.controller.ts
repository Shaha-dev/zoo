import { Controller, Get } from '@nestjs/common';
import { PandaService } from './panda.service';

/** Localhost:3000/panda/greet **/
@Controller('panda')
export class PandaController {
  constructor(private readonly pandaService: PandaService) {}

  @Get()
  public getHello(): string {
    return this.pandaService.getHello();
  }

  @Get("greet")
  public introduce(): string {
    return this.pandaService.introduce();
  }
}
