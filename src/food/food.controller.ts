import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FoodService } from './food.service';
import { CreateFoodDto } from './dto/create-food.dto';
import { SearchFoodDto } from './dto/search-food.dto';
import { Food } from './entities/food.entity';

// All routes in this controller will be prefixed with 'restaurants/:restaurantId/food'
// and will be protected by the AuthGuard.
@Controller('restaurants/:restaurantId/food')
@UseGuards(AuthGuard())
export class FoodController {
  constructor(private readonly foodService: FoodService) {}

  //Endpoint to create a new food item for a specific restaurant.
  @Post()
  create(
    @Body(ValidationPipe) createFoodDto: CreateFoodDto,
    @Param('restaurantId') restaurantId: string,
  ): Promise<Food> {
    return this.foodService.create(createFoodDto, restaurantId);
  }

  //Endpoint to get a list of all food items for a specific restaurant, with optional search.
  @Get()
  findAll(
    @Param('restaurantId') restaurantId: string,
    @Query(ValidationPipe) searchFoodDto: SearchFoodDto,
  ): Promise<Food[]> {
    return this.foodService.findAll(restaurantId, searchFoodDto);
  }
}
