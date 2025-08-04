import { Restaurant } from 'src/restaurants/entities/restaurant.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('food_items')
export class Food {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column('decimal')
  price: number;

  // This sets up the relationship. Many food items can belong to one restaurant.
  @ManyToOne(() => Restaurant, (restaurant) => restaurant.id, { eager: false })
  restaurant: Restaurant;
}
