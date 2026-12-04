
/// <reference types="google.maps" />

import { importLibrary, setOptions } from "@googlemaps/js-api-loader";
import { useEffect, useRef, useState } from "react";

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

if (apiKey) {
  setOptions({
    key: apiKey,
  });
}

type MapProps = {
  direccionDestino: string;
  displayNameOrigen: string;
  displayNameDestino: string;
  onDisplayNameOrigen: (nombre: string) => void;
  onDisplayNameDestino: (nombre: string) => void;
};

function Map({
  direccionDestino,
  displayNameOrigen,
  displayNameDestino,
  onDisplayNameOrigen,
  onDisplayNameDestino,
}: MapProps) {
  const mapElement = useRef<HTMLDivElement>(null);
  const geocoder = useRef<google.maps.Geocoder | null>(null);

  const [isLoading, setISLoading] = useState(Boolean(apiKey));
  const [loadError, setLoadError] = useState("");
  const [geocoderReady, setGeocoderReady] = useState(false);

  useEffect(() => {
    if (!apiKey || !mapElement.current) {
      setISLoading(false);
      return;
    }

    async function inicializarMapa() {
      try {
        setISLoading(true);

        const { Map: GoogleMap } = await importLibrary("maps");
        const { AdvancedMarkerElement } =
          await importLibrary("marker");

        if (!mapElement.current) return;

        geocoder.current = new google.maps.Geocoder();

        const currentPosition =
          await new Promise<GeolocationPosition | null>((resolve) => {
            if (!navigator.geolocation) {
              resolve(null);
              return;
            }

            navigator.geolocation.getCurrentPosition(
              resolve,
              () => resolve(null),
              {
                enableHighAccuracy: true,
                timeout: 10000,
              }
            );
          });

        const position = currentPosition
          ? {
              lat: currentPosition.coords.latitude,
              lng: currentPosition.coords.longitude,
            }
          : {
              lat: 18.5141463,
              lng: -88.3059787,
            };

        const map = new GoogleMap(mapElement.current, {
          center: position,
          zoom: 14,
          mapId: import.meta.env.VITE_GOOGLE_MAPS_MAP_ID,
          mapTypeControl: true,
          streetViewControl: true,
          fullscreenControl: true,
        });

        if (currentPosition) {
          new AdvancedMarkerElement({
            map,
            position,
          });

          geocoder.current.geocode(
            { location: position },
            (results, status) => {
              if (status === "OK" && results?.length) {
                onDisplayNameOrigen(
                  results[0].formatted_address
                );
              } else {
                onDisplayNameOrigen("");
              }
            }
          );
        } else {
          onDisplayNameOrigen("");
        }

        setGeocoderReady(true);
      } catch (error) {
        console.log("No se pudo cargar Google Maps", error);
        setLoadError("No se pudo cargar el mapa");
      } finally {
        setISLoading(false);
      }
    }

    void inicializarMapa();
  }, [onDisplayNameOrigen]);

  useEffect(() => {
    if (!geocoderReady || !geocoder.current) return;

    if (!direccionDestino.trim()) {
      onDisplayNameDestino("");
      return;
    }

    geocoder.current.geocode(
      { address: direccionDestino },
      (results, status) => {
        if (status === "OK" && results?.length) {
          onDisplayNameDestino(
            results[0].formatted_address
          );
        } else {
          onDisplayNameDestino("");
        }
      }
    );
  }, [
    direccionDestino,
    geocoderReady,
    onDisplayNameDestino,
  ]);

  const mapMessage =
    loadError || (!apiKey ? "Configura tu apikey correctamente" : "");

  return (
    <section className="bg-surface-container-lowest rounded-2xl border border-border-subtle overflow-hidden shadow-sm flex flex-col">

      <div className="px-5 py-3 border-b border-border-subtle/80 flex items-center justify-between">
        <h2 className="text-xs font-bold text-on-surface uppercase tracking-wider">
          Ruta Proyectada
        </h2>

        <span className="text-xs font-bold text-secondary bg-surface-container-low px-2.5 py-1 rounded-md">
          3.8 km • 12 min
        </span>
      </div>

      <div className="relative w-full h-64 bg-slate-100 overflow-hidden">
        <div
          id="mapa"
          className="absolute inset-0"
          ref={mapElement}
        />

        {(isLoading || mapMessage) && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100">
            {isLoading ? "Cargando Mapa ..." : mapMessage}
          </div>
        )}
      </div>

      {(displayNameOrigen || displayNameDestino) && (
        <div className="px-5 py-3 bg-surface-container-low/50 flex flex-col gap-2 text-xs text-secondary border-t border-border-subtle/60">

          {displayNameOrigen && (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0"></span>

              <span className="text-on-surface font-medium">
                {displayNameOrigen}
              </span>
            </div>
          )}

          {displayNameDestino && (
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0"></span>

              <span className="text-on-surface font-medium">
                {displayNameDestino}
              </span>
            </div>
          )}

        </div>
      )}

    </section>
  );
}

export default Map;
