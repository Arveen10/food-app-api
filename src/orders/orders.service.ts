import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Food } from 'src/food/entities/food.entity';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrderItem } from './entities/order-item.entity';
import { User } from 'src/auth/entities/user.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(Food)
    private foodRepository: Repository<Food>,
  ) {}

  async create(createOrderDto: CreateOrderDto, user: User): Promise<Order> {
    const { items } = createOrderDto;
    let totalPrice = 0;
    const orderItems: OrderItem[] = [];

    // Process each item in the order
    for (const item of items) {
      const food = await this.foodRepository.findOneBy({ id: item.foodId });
      if (!food) {
        throw new NotFoundException(
          `Food item with ID "${item.foodId}" not found`,
        );
      }

      const orderItem = new OrderItem();
      orderItem.food = food;
      orderItem.quantity = item.quantity;
      orderItem.price = food.price;
      orderItems.push(orderItem);

      totalPrice += item.quantity * food.price;
    }

    const order = this.orderRepository.create({
      user,
      items: orderItems,
      totalPrice,
    });

    return this.orderRepository.save(order);
  }
}
