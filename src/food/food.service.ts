import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Restaurant } from 'src/restaurants/entities/restaurant.entity';
import { ILike, Repository } from 'typeorm';
import { Food } from './entities/food.entity';
import { CreateFoodDto } from './dto/create-food.dto';
import { SearchFoodDto } from './dto/search-food.dto';

@Injectable()
export class FoodService {
  constructor(
    @InjectRepository(Food)
    private foodRepository: Repository<Food>,
    @InjectRepository(Restaurant)
    private restaurantRepository: Repository<Restaurant>,
  ) {}

  // Creates a new food item and associates it with a restaurant.
  async create(
    createFoodDto: CreateFoodDto,
    restaurantId: string,
  ): Promise<Food> {
    const restaurant = await this.restaurantRepository.findOneBy({
      id: restaurantId,
    });
    if (!restaurant) {
      throw new NotFoundException(
        `Restaurant with ID "${restaurantId}" not found`,
      );
    }

    const food = this.foodRepository.create({
      ...createFoodDto,
      restaurant,
    });

    await this.foodRepository.save(food);
    return food;
  }

  // Finds all food items for a specific restaurant, with optional search.
  async findAll(
    restaurantId: string,
    searchFoodDto: SearchFoodDto,
  ): Promise<Food[]> {
    const { search } = searchFoodDto;
    const queryOptions = {
      where: {
        restaurant: { id: restaurantId },
        ...(search && { name: ILike(`%${search}%`) }),
      },
    };

    return this.foodRepository.find(queryOptions);
  }
}
