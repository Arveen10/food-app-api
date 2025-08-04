import { Type } from 'class-transformer';
import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';

// This class defines the structure for a single item within an order.
class OrderItemDto {
  @IsUUID()
  @IsNotEmpty()
  foodId: string;

  @IsNumber()
  @Min(1)
  quantity: number;
}

// This is the main DTO for creating an order.
export class CreateOrderDto {
  @IsArray()
  // This validates each item in the array against OrderItemDto.
  @ValidateNested({ each: true })
  // This ensures the nested objects are transformed into instances of OrderItemDto.
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
