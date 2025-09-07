import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PandaModule } from './panda/panda.module';
import { DogModule } from './dog/dog.module';

@Module({
  imports: [PandaModule, DogModule],
  controllers: [AppController],
  providers: [AppService],
  // exports
})
export class AppModule {}
