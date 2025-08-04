import { IsOptional, IsString } from 'class-validator';

export class SearchRestaurantsDto {
  @IsOptional()
  @IsString()
  search?: string;
}
