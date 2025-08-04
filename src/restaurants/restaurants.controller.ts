import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  UseGuards,
  ValidationPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { Restaurant } from './entities/restaurant.entity';
import { SearchRestaurantsDto } from './dto/search-restaurant.dto';

@Controller('restaurants')
@UseGuards(AuthGuard())
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @Post()
  create(
    @Body(ValidationPipe) createRestaurantDto: CreateRestaurantDto,
  ): Promise<Restaurant> {
    return this.restaurantsService.create(createRestaurantDto);
  }

  @Get()
  findAll(
    @Query(ValidationPipe) searchDto: SearchRestaurantsDto,
  ): Promise<Restaurant[]> {
    return this.restaurantsService.findAll(searchDto);
  }
}
