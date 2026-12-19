# Chat CHECKOUT · carrito y pedido

Carrito persistido y flujo de pedido (resumen → cuenta → pedido por WhatsApp → confirmación).
Abrir: `claude -n CHECKOUT` la primera vez y `claude --resume CHECKOUT` después, desde `src/features/checkout`.

@CHECKOUT.md

## Reglas de la sesión
- Alcance: `src/features/checkout`, `src/features/cart` y `src/app/(store)/checkout`, más sus pruebas.
- **Nada cobra ni envía pedidos reales** sin autorización explícita. La pasarela de pago es decisión de Juan Pablo: Stripe no acepta cuentas registradas en Colombia.
- Precios, licencias y texto del mensaje de WhatsApp son decisiones de producto: se preguntan.
- Regla 2b: el número de WhatsApp y la marca vienen de `src/config/site.ts` (`getWhatsappUrl`), no del módulo.
- Mantén `CHECKOUT.md` al día. Empieza los comandos con el bloque del límite de carpeta.

## Check obligatorio antes de dar algo por terminado
```bash
# bloque del límite de carpeta (CLAUDE.md de la raíz) y luego, desde la raíz:
pnpm exec vitest run src/features/checkout src/features/cart && pnpm exec eslint src/features/checkout src/features/cart && pnpm exec tsc --noEmit
```

## Reglas que no se rompen
- Si cambia la forma de `CartItem`, se sube `CART_STORAGE_VERSION` y se agrega su paso en `migrateCart` (con prueba). Si no, el `localStorage` de los clientes se corrompe en silencio.
- `partialize` solo guarda `items`.
- Tipos genéricos (`ProductItem`, `PricingPlan`, `ProductType`): nada específico de beats en el checkout.

## Dónde va cada cosa
| Qué | Dónde |
|---|---|
| Tipos, migraciones y store del carrito | `features/cart/core`, `features/cart/store` |
| Lógica pura del pedido (mensaje) | `features/checkout/core` |
| Estado del flujo y tipos de producto | `features/checkout/store` |
| Pasos del flujo | `features/checkout/components` |

## Trampas conocidas
- Los tipos de producto viven en `checkout/store/checkout.store.ts` y los importan `beats` y `cart`: moverlos rompe a esos dos.
- El paso `"payment"` de `CheckoutStep` hoy es el pedido por WhatsApp.
- `order-confirmation.tsx` tiene un TODO: faltan las URLs de descarga reales.
