import { Injectable, NotFoundException } from '@nestjs/common';
import { Producto } from './interfaces/producto.interface';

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
}
