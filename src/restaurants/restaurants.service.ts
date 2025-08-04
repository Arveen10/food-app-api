import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Restaurant } from './entities/restaurant.entity';
import { ILike, Repository } from 'typeorm';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { SearchRestaurantsDto } from './dto/search-restaurant.dto';

@Injectable()
export class RestaurantsService {
  constructor(
    @InjectRepository(Restaurant)
    private restaurantsRepository: Repository<Restaurant>,
  ) {}

  //Creates a new restaurant record in the database
  async create(createRestaurantDto: CreateRestaurantDto): Promise<Restaurant> {
    const restaurant = this.restaurantsRepository.create(createRestaurantDto);
    await this.restaurantsRepository.save(restaurant);
    return restaurant;
  }

  // Retrieves all restaurants from the database
  // If a search term is provided, it filters restaurants by name or description
  async findAll(searchDto: SearchRestaurantsDto): Promise<Restaurant[]> {
    const { search } = searchDto;

    if (search) {
      // If a search term exists, find restaurants where the name or description
      // contains the search term (case-insensitive).
      return this.restaurantsRepository.find({
        where: [
          { name: ILike(`%${search}%`) },
          { description: ILike(`%${search}%`) },
        ],
      });
    }
    // If no search term, return all restaurants.
    return this.restaurantsRepository.find();
  }
}
