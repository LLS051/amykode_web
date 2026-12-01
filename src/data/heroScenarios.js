import {
  Laptop,
  Shirt,
  UtensilsCrossed,
  Users,
  Stethoscope,
  Boxes,
  ChefHat,
  Wallet,
  FileText,
  CircleCheck,
  CreditCard,
  CalendarCheck,
} from 'lucide-vue-next'

/*
 * Ejemplos que muestra la ventana del hero.
 * Todos los nombres, montos y cantidades son datos ILUSTRATIVOS dentro de la maqueta de la
 * interfaz: no son clientes ni cifras reales de Amykode.
 *
 * Cada ejemplo:
 *  - label / icon: el botón del selector
 *  - title / subtitle / module: la barra de la ventana
 *  - listHead / list: la columna lateral (contexto; se oculta en tablet y móvil)
 *  - items: dos líneas del documento
 *  - total: la línea que aparece en el paso 1
 *  - event: lo que el sistema hace solo (paso 2)
 *  - done: el resultado final (paso 3) y sus dos acciones
 *  - alt: descripción para lectores de pantalla
 */
export const heroScenarios = [
  {
    id: 'tecnologia',
    label: 'Tecnología',
    icon: Laptop,
    title: 'Factura A-1043',
    subtitle: 'Comercial Norte',
    module: 'Facturación · Inventario',
    listHead: 'Facturas de hoy',
    list: [
      { id: 'A-1043', name: 'Comercial Norte', status: 'Borrador', tone: 'info', active: true },
      { id: 'A-1042', name: 'Grupo Sol', status: 'Pagada', tone: 'ok' },
      { id: 'A-1041', name: 'Oficina Central', status: 'Pagada', tone: 'ok' },
      { id: 'A-1040', name: 'Distribuidora R.', status: 'Pendiente', tone: 'info' },
    ],
    items: [
      { name: 'Laptop 14" Core i5', qty: '× 2', amount: '$1,180.00' },
      { name: 'Monitor 24" IPS', qty: '× 2', amount: '$310.00' },
    ],
    total: { label: 'Total con impuestos', value: '$1,490.00' },
    event: { icon: Boxes, text: 'Inventario actualizado: −2 laptops, −2 monitores' },
    done: { icon: CircleCheck, text: 'Factura emitida y enviada al cliente', actions: ['Enviada', 'PDF'] },
    alt: 'Sistema de facturación de Amykode emitiendo una factura y descontando el inventario',
  },
  {
    id: 'ropa',
    label: 'Tienda de ropa',
    icon: Shirt,
    title: 'Ticket B-2187',
    subtitle: 'Venta en tienda',
    module: 'Punto de venta · Stock',
    listHead: 'Ventas de hoy',
    list: [
      { id: 'B-2187', name: 'Venta en tienda', status: 'En caja', tone: 'info', active: true },
      { id: 'B-2186', name: 'Pedido en línea', status: 'Pagado', tone: 'ok' },
      { id: 'B-2185', name: 'Cambio de talla', status: 'Pendiente', tone: 'info' },
      { id: 'B-2184', name: 'Venta en tienda', status: 'Pagado', tone: 'ok' },
    ],
    items: [
      { name: 'Jeans slim · talla 32', qty: '× 1', amount: '$39.90' },
      { name: 'Camisa de lino · M', qty: '× 2', amount: '$59.80' },
    ],
    total: { label: 'Total a cobrar', value: '$99.70' },
    event: { icon: Boxes, text: 'Stock por talla actualizado: jeans 32 quedan 4' },
    done: { icon: CreditCard, text: 'Pago con tarjeta aprobado y ticket enviado', actions: ['Cobrado', 'Ticket'] },
    alt: 'Punto de venta de Amykode para una tienda de ropa cobrando una venta y actualizando el stock por talla',
  },
  {
    id: 'restaurante',
    label: 'Restaurante',
    icon: UtensilsCrossed,
    title: 'Mesa 7',
    subtitle: '4 personas',
    module: 'Comandas · Cocina',
    listHead: 'Mesas',
    list: [
      { id: 'Mesa 7', name: '4 personas', status: 'Por cobrar', tone: 'info', active: true },
      { id: 'Mesa 3', name: '2 personas', status: 'En cocina', tone: 'info' },
      { id: 'Mesa 5', name: '6 personas', status: 'Pagada', tone: 'ok' },
      { id: '#112', name: 'Para llevar', status: 'Listo', tone: 'ok' },
    ],
    items: [
      { name: 'Menú del día', qty: '× 4', amount: '$48.00' },
      { name: 'Limonada natural', qty: '× 4', amount: '$10.00' },
    ],
    total: { label: 'Cuenta de la mesa', value: '$58.00' },
    event: { icon: ChefHat, text: 'Comanda en cocina e insumos descontados' },
    done: { icon: CircleCheck, text: 'Cuenta cerrada y factura emitida', actions: ['Cerrada', 'Factura'] },
    alt: 'Sistema de Amykode para restaurantes enviando una comanda a cocina y cerrando la cuenta de una mesa',
  },
  {
    id: 'nomina',
    label: 'Nómina',
    icon: Users,
    title: 'Planilla 2.ª quincena',
    subtitle: 'Noviembre',
    module: 'Recursos humanos · Payroll',
    listHead: 'Planillas',
    list: [
      { id: 'Q2 Nov', name: '48 colaboradores', status: 'En cálculo', tone: 'info', active: true },
      { id: 'Q1 Nov', name: '47 colaboradores', status: 'Pagada', tone: 'ok' },
      { id: 'Vacaciones', name: '3 solicitudes', status: 'Pendiente', tone: 'info' },
      { id: 'Altas', name: '2 ingresos', status: 'Listo', tone: 'ok' },
    ],
    items: [
      { name: 'Salarios base', qty: '48', amount: '$36,480.00' },
      { name: 'Horas extra', qty: '62 h', amount: '$1,240.00' },
    ],
    total: { label: 'Neto a pagar', value: '$33,915.40' },
    event: { icon: Wallet, text: 'Deducciones y aportes calculados automáticamente' },
    done: { icon: FileText, text: 'Boletas de pago enviadas a cada colaborador', actions: ['Pagada', 'Boletas'] },
    alt: 'Sistema de nómina de Amykode calculando una planilla quincenal y enviando las boletas de pago',
  },
  {
    id: 'clinica',
    label: 'Clínica',
    icon: Stethoscope,
    title: 'Factura C-0458',
    subtitle: 'Consulta general',
    module: 'Facturación · Agenda',
    listHead: 'Pacientes de hoy',
    list: [
      { id: '10:30', name: 'Consulta general', status: 'Por facturar', tone: 'info', active: true },
      { id: '10:00', name: 'Control', status: 'Pagada', tone: 'ok' },
      { id: '11:00', name: 'Laboratorio', status: 'En espera', tone: 'info' },
      { id: '11:30', name: 'Primera visita', status: 'Confirmada', tone: 'ok' },
    ],
    items: [
      { name: 'Consulta de medicina general', qty: '× 1', amount: '$35.00' },
      { name: 'Examen de laboratorio', qty: '× 1', amount: '$22.00' },
    ],
    total: { label: 'Total de la consulta', value: '$57.00' },
    event: { icon: FileText, text: 'Historial del paciente actualizado' },
    done: { icon: CalendarCheck, text: 'Factura emitida y próxima cita agendada', actions: ['Emitida', 'Cita'] },
    alt: 'Sistema de Amykode para clínicas facturando una consulta y agendando la próxima cita',
  },
]
