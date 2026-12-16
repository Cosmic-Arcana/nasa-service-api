import { Module, ValidationPipe } from '@nestjs/common';
import { APP_PIPE } from '@nestjs/core';
import { RPC_CONTEXT_INTERCEPTORS } from '@cosmic-arcana/sdk';
import { ConfigModule } from '@nestjs/config';
import { configuration } from './config/configuration.js';
import { validationSchema } from './config/validation.schema.js';
import { HealthModule } from './health/health.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [configuration],
      validationSchema,
      validationOptions: { libraryOptions: { abortEarly: false, allowUnknown: true } },
    }),
    HealthModule,
  ],
  providers: [
    ...RPC_CONTEXT_INTERCEPTORS,
    {
      provide: APP_PIPE,
      useValue: new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    },
  ],
})
export class AppModule {}
