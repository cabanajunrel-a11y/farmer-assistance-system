
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UsersModule } from './users/users.module.js';
import { FarmersModule } from './farmers/farmers.module.js';
import { BarangaysModule } from './barangays/barangays.module.js';
import { AssistanceProgramsModule } from './assistance-programs/assistance-programs.module.js';
import { CancellationPoliciesModule } from './cancellation-policies/cancellation-policies.module.js';
import { AssistanceRequestsModule } from './assistance-requests/assistance-requests.module.js';
import { SupplyItemsModule } from './supply-items/supply-items.module.js';
import { RequestItemsModule } from './request-items/request-items.module.js';
import { DistributionsModule } from './distributions/distributions.module.js';
import { DistributionItemsModule } from './distributions/distribution-items.module.js';
import { RolesModule } from './roles/roles.module.js';
import { AuthorizationPoliciesModule } from './authorization-policies/authorization-policies.module.js';
import { SuppliersModule } from './suppliers/suppliers.module.js';
import { StockMovementsModule } from './stock-movements/stock-movements.module.js';
import { FeedbackModule } from './feedback/feedback.module.js';
import { AuditLogsModule } from './audit-logs/audit-logs.module.js';
import { AuthModule } from './auth/auth.module.js';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: (configService: ConfigService) => ({
        type: 'postgres' as const,
        host: configService.get<string>('DB_HOST'),
        port: Number(configService.get<string>('DB_PORT')),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),

        autoLoadEntities: true,
        synchronize: false,
      }),
    }),

    UsersModule,
    FarmersModule,
    BarangaysModule,
    AssistanceProgramsModule,
    CancellationPoliciesModule,
    AssistanceRequestsModule,
    SupplyItemsModule,
    RequestItemsModule,
    DistributionsModule,
    DistributionItemsModule,
    RolesModule,
    AuthorizationPoliciesModule,
    SuppliersModule,
    StockMovementsModule,
    FeedbackModule,
    AuditLogsModule,
    AuthModule,
    
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
