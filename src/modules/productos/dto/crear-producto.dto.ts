import { IsString, IsNotEmpty, IsNumber, IsInt, Min } from 'class-validator';

export class CrearProductoDto {
  @IsString()
  @IsNotEmpty()
  codigoBarras!: string;

  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @IsNumber()
  @Min(0)
  precio!: number;

  @IsInt()
  @Min(0)
  stock!: number;
}
