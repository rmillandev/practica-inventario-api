export interface Repository<T extends { id: number }> {

    obtenerTodos(): T[];
    obtenerPorId(id: number): T | undefined;
    crear(datos: Omit<T, 'id'>): T;
    actualizar(entidad: T): T | undefined;
    eliminar(id: number): boolean;

}