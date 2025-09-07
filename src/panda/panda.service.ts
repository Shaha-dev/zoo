import { Injectable } from '@nestjs/common';

@Injectable()
export class PandaService {
    public getHello(): string {
    return "I love bamboos!";
  }

  public introduce(): string {
    return "My name is Kungfu!"
  }
}
