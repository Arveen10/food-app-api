import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { RestaurantsModule } from './restaurants/restaurants.module';
import { FoodModule } from './food/food.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [
    // 1. Configure environment variables.
    //    `isGlobal: true` makes the .env variables available throughout the app.
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Configure the database connection using TypeORM.
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST,
      port: parseInt(process.env.POSTGRES_PORT || '5432', 10),
      username: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
      autoLoadEntities: true,
      synchronize: true,
    }),

    AuthModule,

    RestaurantsModule,

    FoodModule,

    OrdersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
