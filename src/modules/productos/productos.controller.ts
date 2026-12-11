import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { ProductosService } from './productos.service';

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

  @Get(':id')
  obtenerPorId(@Param('id', ParseIntPipe) id: number) {
    return this.productoService.obtenerPorId(id);
  }
}
