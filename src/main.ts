
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.enableCors({
    origin: true,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Farmer Assistance and Distribution Management System')
    .setDescription('REST API documentation for the Farmer Assistance System')
    .setVersion('1.0')
    .addServer('http://127.0.0.1:3000')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);

  SwaggerModule.setup('api/docs', app, document);

  const port = Number(configService.get('APP_PORT')) || 3000;

  await app.listen(port, '0.0.0.0');

  console.log('================================');
  console.log('BACKEND STARTED SUCCESSFULLY');
  console.log(`Port: ${port}`);
  console.log(`Swagger: http://127.0.0.1:${port}/api/docs`);
  console.log(`Swagger JSON: http://127.0.0.1:${port}/api/docs-json`);
  console.log('================================');
}

bootstrap().catch((error: unknown) => {
  console.error('Application failed to start:', error);
  process.exit(1);
});
