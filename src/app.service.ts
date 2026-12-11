import { Injectable } from '@nestjs/common';
import { EstadoAplicacion } from './estado-aplicacion.interface';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }
  getEstado(): EstadoAplicacion {
    return {
      nombre: 'Inventario API',
      version: '0.0.1',
      activo: true,
    };
  }
}
