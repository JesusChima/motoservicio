
import { request } from "./client";

export type OrderReferences = {
  cliente_id: number;
  categoria_id: number;
  repartidor_id: number;
};

export type NewOrder = OrderReferences & {
  direccion_destino: string;
  precio: number;
  estado_id?: number;
  descripcion?: string;
  direccion_origen?: string;
  origen_lat?: number;
  origen_lng?: number;
  destino_lat?: number;
  destino_lng?: number;
  distancia_km?: number;
  duracion_min?: number;
};

export type Order = OrderReferences & {
  id: number;
  cliente: string;
  categoria: string;
  repartidor: string;
  estado: string;
  estado_color: string;
  descripcion: string | null;
  direccion_origen: string | null;
  direccion_destino: string;
  destino_lat: string | null;
  destino_lng: string | null;
  origen_lat: string | null;
  origen_lng: string | null;
  distancia_km: string | null;
  duracion_min: string | null;
  precio: string;
  creado_en: string;
};

export const getOrders = () => request<Order[]>("/api/pedidos");

export const createOrder = (order: NewOrder) =>
  request<{ id: number } & NewOrder>("/api/pedidos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });
