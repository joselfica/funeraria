import { router } from '@inertiajs/react';
import { useEffect, useRef } from 'react';

/**
 * Filtra un listado de Inertia mientras el usuario escribe.
 *
 * - Espera `delay` ms después de la última tecla antes de pedir los datos.
 * - Conserva el estado de la página y el scroll, y no llena el historial.
 * - Vuelve a la página 1 de forma natural, porque no se envía `page`.
 * - Los demás filtros (estado, tipo, etc.) se pasan en `extraParams`.
 *
 * Uso:
 *   const [search, setSearch] = useState(filters.search || '');
 *   useDebouncedSearch('/clients', search, { status });
 */
export function useDebouncedSearch(
    url: string,
    search: string,
    extraParams: Record<string, unknown> = {},
    delay = 300,
) {
    // Último valor ya enviado al servidor (evita peticiones repetidas
    // al montar la página o en modo estricto de React).
    const lastSent = useRef(search);

    // Siempre los filtros más recientes, sin reiniciar el temporizador.
    const paramsRef = useRef(extraParams);
    paramsRef.current = extraParams;

    useEffect(() => {
        if (search === lastSent.current) {
            return;
        }

        const timeout = setTimeout(() => {
            lastSent.current = search;

            router.get(
                url,
                { ...paramsRef.current, search },
                { preserveState: true, preserveScroll: true, replace: true },
            );
        }, delay);

        return () => clearTimeout(timeout);
    }, [search, url, delay]);
}