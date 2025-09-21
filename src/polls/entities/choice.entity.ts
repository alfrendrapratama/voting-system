import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';

import { Poll } from './poll.entity';
@Entity ('choices')
export class Choice {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'poll_id' })
    pollId: number;

    @Column({ length: 100 })
    label: string;

    @ManyToOne(() => Poll,  (poll) => poll.choices)
    @JoinColumn({ name: 'poll_id' })
    poll: Poll;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}