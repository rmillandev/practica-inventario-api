import { Injectable } from '@nestjs/common';
import type { Producto } from '../interfaces/producto.interface';
import { Repository } from '../../../common/interfaces/repository.interface';

@Injectable()
export class ProductosRepository implements Repository<Producto> {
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

  obtenerPorId(id: number): Producto | undefined {
    return this.productos.find((p) => p.id === id);
  }

  obtenerActivos(): Producto[] {
    return this.productos.filter((p) => p.activo === true);
  }

  obtenerSinStock(): Producto[] {
    return this.productos.filter((p) => p.stock === 0);
  }

  buscarPorCodigoBarras(codBarras: string): Producto | undefined {
    return this.productos.find((p) => p.codigoBarras === codBarras);
  }

  existeCodigoBarras(codBarras: string, idExcluido?: number): boolean {
    return this.productos.some(
      (p) => p.codigoBarras === codBarras && p.id !== idExcluido,
    );
  }

  crear(datos: Omit<Producto, 'id'>): Producto {
    const id = this.siguienteId++;

    const producto: Producto = {
      ...datos,
      id: id,
    };

    this.productos.push(producto);

    return producto;
  }

  actualizar(producto: Producto): Producto | undefined {
    const indiceProducto = this.productos.findIndex(
      (p) => p.id === producto.id,
    );

    if (indiceProducto === -1) return undefined;

    this.productos[indiceProducto] = producto;

    return producto;
  }

  eliminar(id: number): boolean {
    const indiceProducto = this.productos.findIndex((p) => p.id === id);

    if (indiceProducto === -1) return false;

    this.productos.splice(indiceProducto, 1);

    return true;
  }
}
