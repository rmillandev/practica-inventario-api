import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Producto } from './interfaces/producto.interface';
import { CrearProductoDto } from './dto/crear-producto.dto';
import { ActualizarProductoDto } from './dto/actualizar-producto.dto';
import { ProductosRepository } from './repositories/productos.repository';

@Injectable()
export class ProductosService {
  constructor(private readonly repository: ProductosRepository) {}

  obtenerTodos(): Producto[] {
    return this.repository.obtenerTodos();
  }

  obtenerPorId(id: number): Producto {
    const producto = this.repository.obtenerPorId(id);

    if (producto === undefined)
      throw new NotFoundException('Producto no encontrado');

    return producto;
  }

  obtenerActivos(): Producto[] {
    return this.repository.obtenerActivos();
  }

  obtenerSinStock(): Producto[] {
    return this.repository.obtenerSinStock();
  }

  buscarPorCodigoBarras(codBarras: string): Producto {
    const producto = this.repository.buscarPorCodigoBarras(codBarras);

    if (producto === undefined)
      throw new NotFoundException('Producto no encontrado');

    return producto;
  }

  crearProducto(dto: CrearProductoDto): Producto {
    const existe = this.repository.existeCodigoBarras(dto.codigoBarras);

    if (existe) throw new ConflictException('El codigo de barras ya existe');

    const datos: Omit<Producto, 'id'> = {
      codigoBarras: dto.codigoBarras,
      nombre: dto.nombre,
      precio: dto.precio,
      stock: dto.stock,
      activo: true,
    };

    const productoCreado = this.repository.crear(datos);

    return productoCreado;
  }

  actualizarProducto(id: number, dto: ActualizarProductoDto): Producto {
    const producto = this.obtenerPorId(id);

    if (dto.codigoBarras !== undefined) {
      const existe = this.repository.existeCodigoBarras(dto.codigoBarras, id);
      if (existe)
        throw new ConflictException(
          'Ya existe este codigo de barras en otro producto.',
        );
    }

    const productoActualizado = {
      ...producto,
      ...dto,
    };

    const resultado = this.repository.actualizar(productoActualizado);

    if (resultado === undefined) {
      throw new NotFoundException('Producto no encontrado');
    }

    return resultado;
  }

  eliminarProducto(id: number): void {
    const eliminado = this.repository.eliminar(id);
    if (!eliminado) throw new NotFoundException('Este producto no existe');
  }

  desactivarProducto(id: number): Producto {
    const producto = this.obtenerPorId(id);

    const productoDesactivado: Producto = {
      ...producto,
      activo: false,
    };

    const resultado = this.repository.actualizar(productoDesactivado);

    if (resultado === undefined) {
      throw new NotFoundException('Producto no encontrado');
    }

    return resultado;
  }

  activarProducto(id: number): Producto {
    const producto = this.obtenerPorId(id);

    const productoDesactivado: Producto = {
      ...producto,
      activo: true,
    };

    const resultado = this.repository.actualizar(productoDesactivado);

    if (resultado === undefined) {
      throw new NotFoundException('Producto no encontrado');
    }

    return resultado;
  }
}
