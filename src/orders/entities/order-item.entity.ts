import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Order } from './order.entity';
import { Food } from 'src/food/entities/food.entity';

@Entity('order_items')
export class OrderItem {
  push(orderItems: OrderItem) {
      throw new Error('Method not implemented.');
  }
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Order, (order) => order.items)
  order: Order;

  @ManyToOne(() => Food, (food) => food.id)
  food: Food;

  @Column()
  quantity: number;

  @Column('decimal')
  price: number;
}
