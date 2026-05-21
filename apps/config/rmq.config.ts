import { ConfigService } from '@nestjs/config';
import {
    Transport,
    ClientProviderOptions,
    RmqOptions,
} from '@nestjs/microservices';

export const getRmqConfig = (
    configService: ConfigService,
    name: string,
    queue: string,
): ClientProviderOptions => ({
    name,
    transport: Transport.RMQ,
    options: {
        urls: [configService.get<string>('RABBITMQ_URL')!],
        queue,
        queueOptions: {
            durable: true,
        },
    },
});

export const getRmqOptions = (queue: string): RmqOptions => ({
    transport: Transport.RMQ,
    options: {
        urls: [process.env.RABBITMQ_URL!],
        queue,
        queueOptions: {
            durable: true,
        },
    },
});