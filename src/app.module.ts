import { Module } from '@nestjs/common';
import { TracksModule } from './tracks/tracks.module';
import { ClienteModule } from './cliente/cliente.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';




@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '1234',
      database: 'ayacucho',
      autoLoadEntities: true,
      synchronize: false,
    }),
    TracksModule,
    ClienteModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
