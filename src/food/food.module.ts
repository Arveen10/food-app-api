import { Module } from '@nestjs/common';
import { FoodController } from './food.controller';
import { FoodService } from './food.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'src/auth/auth.module';
import { Food } from './entities/food.entity';
import { Restaurant } from 'src/restaurants/entities/restaurant.entity';

@Module({
  // Make both Food and Restaurant entities available within this module's scope.
  imports: [TypeOrmModule.forFeature([Food, Restaurant]), AuthModule],
  controllers: [FoodController],
  providers: [FoodService],
})
export class FoodModule {}
