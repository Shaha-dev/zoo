import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOOW WOOW!';
  }

  public introduce(): string {
    return 'My name is Kimchi!';
  }

  public modifyDetail(): string {
    return 'Successfully modified';
  }
}
