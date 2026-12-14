import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CrearProductoDto } from './dto/crear-producto.dto';
import { ActualizarProductoDto } from './dto/actualizar-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productoService: ProductosService) {}

  @Get()
  obtenerTodos() {
    return this.productoService.obtenerTodos();
  }

  @Get('activos')
  obtenerActivos() {
    return this.productoService.obtenerActivos();
  }

  @Get('sin-stock')
  obtenerSinStock() {
    return this.productoService.obtenerSinStock();
  }

  @Get('buscar')
  buscarPorCodigoBarras(@Query('codBarras') codBarras: string) {
    return this.productoService.buscarPorCodigoBarras(codBarras);
  }

  @Post()
  crear(@Body() dto: CrearProductoDto) {
    return this.productoService.crearProducto(dto);
  }

  @Get(':id')
  obtenerPorId(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.obtenerPorId(id);
  }

  @Patch(':id')
  actualizarProducto(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ActualizarProductoDto,
  ) {
    return this.productoService.actualizarProducto(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  eliminarProducto(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.eliminarProducto(id);
  }

  @Patch(':id/desactivar')
  desactivarProducto(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.desactivarProducto(id);
  }

  @Patch(':id/activar')
  activarProducto(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.activarProducto(id);
  }
}
