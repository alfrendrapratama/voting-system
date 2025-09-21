// src/polls/polls.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PollsService } from './polls.service';
import { PollsController } from './polls.controller';
import { Poll } from './entities/poll.entity';
import { Choice } from './entities/choice.entity';
import { Vote } from './entities/vote.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Poll, Choice, Vote])],
  controllers: [PollsController],
  providers: [PollsService],
})
export class PollsModule {}