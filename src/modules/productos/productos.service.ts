import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Producto } from './interfaces/producto.interface';
import { CrearProductoDto } from './dto/crear-producto.dto';
import { ActualizarProductoDto } from './dto/actualizar-producto.dto';

@Injectable()
export class ProductosService {
  private productos: Producto[] = [
    {
      id: 1,
      codigoBarras: '770001',
      nombre: 'Camisa',
      precio: 50000,
      stock: 20,
      activo: true,
    },
    {
      id: 2,
      codigoBarras: '770002',
      nombre: 'Pantalon',
      precio: 80000,
      stock: 15,
      activo: true,
    },
    {
      id: 3,
      codigoBarras: '770003',
      nombre: 'Zapatos',
      precio: 120000,
      stock: 0,
      activo: false,
    },
  ];

  private siguienteId = 4;

  obtenerTodos(): Producto[] {
    return this.productos;
  }

  obtenerPorId(id: number): Producto {
    const producto = this.productos.find((p) => id === p.id);

    if (producto === undefined)
      throw new NotFoundException('Producto no encontrado');

    return producto;
  }

  obtenerActivos(): Producto[] {
    return this.productos.filter((p) => p.activo === true);
  }

  obtenerSinStock(): Producto[] {
    return this.productos.filter((p) => p.stock === 0);
  }

  buscarPorCodigoBarras(codBarras: string): Producto {
    const producto = this.productos.find((p) => p.codigoBarras === codBarras);

    if (producto === undefined)
      throw new NotFoundException('Producto no encontrado');

    return producto;
  }

  crearProducto(dto: CrearProductoDto): Producto {
    const existe = this.productos.some((p) => p.codigoBarras === dto.codigoBarras);

    if (existe) throw new ConflictException("El codigo de barras ya existe")
    
    const id = this.siguienteId++;
      
    const producto: Producto = {
      id: id,
      codigoBarras: dto.codigoBarras,
      nombre: dto.nombre,
      precio: dto.precio,
      stock: dto.stock,
      activo: true,
    };

    this.productos.push(producto);

    return producto;
  }

  actualizarProducto(id: number, dto: ActualizarProductoDto): Producto {
    const producto = this.obtenerPorId(id);

    const indiceProducto = this.productos.findIndex((p) => p.id === id);

    if (dto.codigoBarras !== undefined) {
      const existe = this.productos.some((p) => p.codigoBarras === dto.codigoBarras && p.id !== id);
      if (existe) throw new ConflictException("Ya existe este codigo de barras en otro producto.");
    }

    const productoActualizado = {
      ...producto,
      ...dto
    }

    this.productos[indiceProducto] = productoActualizado;

    return productoActualizado;
  }

  eliminarProducto(id: number): void {
    const indiceProducto = this.productos.findIndex((p) => p.id === id);

    if (indiceProducto === -1) throw new NotFoundException("Este producto no existe");

    this.productos.splice(indiceProducto, 1);
  }

  desactivarProducto(id: number): Producto {
    const producto = this.obtenerPorId(id);
    
    const productoDesactivado:Producto = {
      ...producto,
      activo: false
    };

    return productoDesactivado;
  }

  activarProducto(id: number): Producto {
    const producto = this.obtenerPorId(id);
    
    const productoDesactivado:Producto = {
      ...producto,
      activo: true
    };

    return productoDesactivado;
  }
}
