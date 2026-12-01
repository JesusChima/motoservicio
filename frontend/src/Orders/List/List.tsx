import { useState } from "react";
import Loading from "../../loading/loading";
import { getOrders } from "../../api/orders";
import { useApi } from "../../hooks/useApi";

function List() {
  const { data: orders, loading, error } = useApi(getOrders, []);
  const [estatus, setEstatus] = useState("");

  const listEstatus: string[] = [...new Set(orders.map((x) => x.estado))];

  const filteredOrders = estatus
    ? orders.filter((order) => order.estado === estatus)
    : orders;

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <section className="p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-700">
        Error al cargar pedidos: {error}
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3 px-1">
        <h2 className="text-sm font-bold text-on-surface whitespace-nowrap">
          Pedidos Registrados
        </h2>

        <select
          value={estatus}
          onChange={(t) => setEstatus(t.target.value)}
          className="w-full h-11 px-3.5 rounded-xl border border-border-subtle bg-surface text-sm text-on-surface focus:outline-none focus:border-primary focus:bg-white transition-all"
          id="productType"
        >
          <option value="">Todos</option>
          {listEstatus.map((x) => (
            <option key={x} value={x}>
              {x}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2.5" id="orderList">
        {filteredOrders.length === 0 ? (
          <p className="text-xs text-secondary px-1">
            No hay pedidos registrados.
          </p>
        ) : (
          filteredOrders.map((item) => (
            <article
              className="bg-surface-container-lowest rounded-xl p-4 border border-border-subtle shadow-sm flex flex-col gap-2"
              key={item.id}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-on-surface">
                  {item.nombre}
                </span>
                <span className="text-sm font-bold text-primary">
                  ${Number(item.precio).toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-secondary">
                <span className="px-2 py-0.5 rounded bg-surface-container-low text-on-surface font-medium">
                  {item.categoria}
                </span>
                <span className="truncate">
                  {item.direccion ?? "Sin dirección"}
                </span>
              </div>
            </article>
          ))
        )}
      </div>
    </section>
  );
}

export default List;