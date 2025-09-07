import { Module } from '@nestjs/common';
import { PandaController } from './panda.controller';
import { PandaService } from './panda.service';

@Module({
  controllers: [PandaController],
  providers: [PandaService]
})
export class PandaModule {}
