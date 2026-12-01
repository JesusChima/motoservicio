import { request } from "./client";

export type Order = {
  id: number;
  categoria_id: number;
  categoria: string;
  repartidor_id: number;
  cliente_id: number;
  nombre: string;
  estado_id: number;
  estado: string;
  precio: number;
  descripcion: string | null;
  direccion_origen: string | null;
  direccion: string | null;
  duracion_min: number | null;
  distancia_km: number | null;
  creado_en: string;
};

export const getOrders = () => request<Order[]>("/api/pedidos");