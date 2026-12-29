// Uruguay landing pages: one per question a gym owner searches for.
// The footer, the related links and each page's metadata read from here.
// The navbar menu groups them by hand: add new ones in src/components/Navbar.astro too.
// Every product claim on these pages was checked against the app's code (tutreino3) on 2026-12-28.

export interface Landing {
  path: string;
  /** Short name: breadcrumb, footer and related links */
  name: string;
  /** One line under the name in the related links */
  teaser: string;
  title: string;
  description: string;
}

export const LANDINGS = {
  uruguay: {
    path: '/software-gimnasios-uruguay',
    name: 'Software para gimnasios en Uruguay',
    teaser: 'Cobros en pesos y dólares, e-Ticket, reservas y precios en UYU.',
    title: 'Software para gimnasios en Uruguay | Tutreino',
    description: 'Cobrá en pesos o en dólares, conciliá las transferencias del BROU y emití el e-Ticket en el mismo sistema. Desde UYU 1.600 al mes, con 30 días de prueba.',
  },
  sedes: {
    path: '/software-gimnasios-varias-sedes-uruguay',
    name: 'Gestión de varias sucursales',
    teaser: 'Agenda, equipo y caja por sede, con todo el negocio en una cuenta.',
    title: 'Software para gimnasios con varias sedes en Uruguay | Tutreino',
    description: 'Gestioná horarios, socios y equipos por sucursal desde una cuenta. Conocé cómo funciona Tutreino para gimnasios en Uruguay y pedí una demo con dos sedes.',
  },
  pilates: {
    path: '/software-estudios-pilates-uruguay',
    name: 'Estudios de pilates',
    teaser: 'Clases con cupo y packs que se descuentan con cada asistencia.',
    title: 'Software para estudios de pilates en Uruguay | Tutreino',
    description: 'Clases con cupo, reservas desde el celular y packs que se descuentan con cada asistencia. Conocé Tutreino para estudios de pilates en Uruguay.',
  },
  factura: {
    path: '/facturacion-electronica-gimnasios-uruguay',
    name: 'Facturación electrónica',
    teaser: 'El e-Ticket sale al cobrar la cuota y llega a DGI.',
    title: 'Facturación electrónica para gimnasios en Uruguay | Tutreino',
    description: 'Cobrás la cuota y el e-Ticket sale a través de Facturando, que lo envía a DGI. Con e-Factura con RUT, notas de crédito y el resumen del mes para tu contador.',
  },
  acceso: {
    path: '/control-de-acceso-gimnasios-uruguay',
    name: 'Control de acceso',
    teaser: 'QR, rostro o huella en la entrada, conectados con la cuota.',
    title: 'Control de acceso para gimnasios en Uruguay | Tutreino',
    description: 'Entrada con QR, rostro o huella conectada con la cuota. Si el plan está vencido, el ingreso se rechaza y ves el motivo. Para gimnasios en Uruguay.',
  },
  crossfit: {
    path: '/software-crossfit-uruguay',
    name: 'CrossFit y funcional',
    teaser: 'WOD con carga y cronómetro, la mejor marca de cada atleta y retos.',
    title: 'Software para CrossFit y funcional en Uruguay | Tutreino',
    description: 'Armá el WOD, cada atleta anota su resultado y ve su mejor marca cuando se repite. Con reservas por cupo, retos con tabla y simulaciones HYROX.',
  },
  entrenadores: {
    path: '/software-entrenadores-personales-uruguay',
    name: 'Entrenadores personales',
    teaser: 'Rutinas en el celular, técnica por video y la mensualidad cobrada.',
    title: 'Software para entrenadores personales en Uruguay | Tutreino',
    description: 'Tus clientes siguen la rutina en el celular y te mandan videos para corregir la técnica. Cobrás con Mercado Pago o transferencia, en persona o a distancia.',
  },
} as const satisfies Record<string, Landing>;

export type LandingKey = keyof typeof LANDINGS;

// Monthly prices in pesos. Keep them in step with #precios in src/pages/index.astro
export const PRICES_UYU = { starter: '1.600', pro: '2.600', elite: '5.000' } as const;
