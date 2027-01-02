'use client';

import { useState, useRef, useEffect, useCallback, type ComponentType } from 'react';
import { usePathname } from 'next/navigation';
import { pushGTMEvent } from '@/lib/gtm';
import {
  X, CaretLeft, Check, CircleNotch, Car, Truck, PawPrint, Heart,
  Stethoscope, Tooth, Package, Buildings, Umbrella, MapPin,
  Calendar, CreditCard, Headset, EnvelopeSimple,
  Van, Bus, Wrench, Hammer, Motorcycle, Lightning,
  Dog, Cat, User, UsersThree, FirstAidKit, Storefront, Briefcase,
  House, ShieldCheck, Broom, Leaf, ForkKnife, CookingPot,
  TruckTrailer, Crane, FireTruck, Jeep,
  Handshake, Key, Drop, HardHat,
  Camera, PencilSimple, FileText, UploadSimple, Phone, Clock,
  WhatsappLogo, Trash,
} from '@phosphor-icons/react';
import type { Icon as PhIcon } from '@phosphor-icons/react';

/* ─── Types ─────────────────────────────────────────────────────────────── */
export type InsType =
  | 'Auto' | 'AutoComercial' | 'Camiones' | 'Mascotas' | 'Vida'
  | 'Salud' | 'Comercial' | 'Umbrella' | 'Dental' | 'Paquete'
  | 'Hogar' | 'Renters' | 'Inundacion' | 'GeneralLiability' | 'WorkersComp' | 'Medicare';

export const TIPO_LABEL: Record<InsType, string> = {
  Auto:             'Seguro de Auto',
  AutoComercial:    'Auto Comercial',
  Camiones:         'Seguro de Camiones',
  Mascotas:         'Seguro de Mascotas',
  Vida:             'Seguro de Vida',
  Salud:            'Seguro de Salud',
  Comercial:        'Seguro Comercial',
  Umbrella:         'Protección Extra',
  Dental:           'Dental y Visión',
  Paquete:          'Paquete Casa + Auto',
  Hogar:            'Seguro de Hogar',
  Renters:          'Seguro de Renters',
  Inundacion:       'Seguro de Inundación',
  GeneralLiability: 'General Liability',
  WorkersComp:      'Workers Compensation',
  Medicare:         'Medicare',
};

interface QuoteData {
  tipo_seguro: InsType | '';
  zip_code: string;
  estado_us: string;
  ciudad: string;
  detalles: Record<string, string>;
  timeline: string;
  tiene_seguro: string;
  fecha_vencimiento: string;
  nombre: string;
  email: string;
  telefono: string;
  mejor_hora: string;
  fuente: string;
  tcpa_consent: boolean;
}

/* ─── Config ─────────────────────────────────────────────────────────────── */
type PhosphorIcon = ComponentType<{ weight?: 'thin'|'light'|'regular'|'bold'|'fill'|'duotone'; className?: string; size?: number }>;

const INSURANCE_OPTIONS: {
  id: InsType; label: string; sublabel: string;
  icon: PhosphorIcon; iconBg: string; iconColor: string; selBg: string; selText: string;
  highlight?: boolean;
}[] = [
  { id: 'Auto',             label: 'Auto Personal',      sublabel: 'Para tu vehículo',           icon: Car as PhosphorIcon,         iconBg: 'bg-blue-100',    iconColor: 'text-blue-600',    selBg: 'bg-blue-600',    selText: 'text-white' },
  { id: 'AutoComercial',    label: 'Auto Comercial',     sublabel: 'Vans, camiones, flotas',     icon: Truck as PhosphorIcon,       iconBg: 'bg-orange-100',  iconColor: 'text-orange-600',  selBg: 'bg-orange-500',  selText: 'text-white', highlight: true },
  { id: 'Camiones',         label: 'Camiones',           sublabel: 'Trucking comercial',         icon: TruckTrailer as PhosphorIcon, iconBg: 'bg-slate-100',   iconColor: 'text-slate-700',   selBg: 'bg-slate-700',   selText: 'text-white', highlight: true },
  { id: 'Hogar',            label: 'Hogar',              sublabel: 'Tu casa protegida',          icon: House as PhosphorIcon,       iconBg: 'bg-teal-100',    iconColor: 'text-teal-600',    selBg: 'bg-teal-600',    selText: 'text-white' },
  { id: 'Renters',          label: 'Renters',            sublabel: 'Tu apartamento',             icon: Key as PhosphorIcon,         iconBg: 'bg-indigo-100',  iconColor: 'text-indigo-600',  selBg: 'bg-indigo-600',  selText: 'text-white' },
  { id: 'Paquete',          label: 'Casa + Auto',        sublabel: 'Paquete con descuento',      icon: Package as PhosphorIcon,     iconBg: 'bg-violet-100',  iconColor: 'text-violet-600',  selBg: 'bg-violet-600',  selText: 'text-white' },
  { id: 'Inundacion',       label: 'Inundación',         sublabel: 'Zona de riesgo',             icon: Drop as PhosphorIcon,        iconBg: 'bg-sky-100',     iconColor: 'text-sky-600',     selBg: 'bg-sky-600',     selText: 'text-white' },
  { id: 'Comercial',        label: 'Negocios',           sublabel: 'Protege tu negocio',         icon: Buildings as PhosphorIcon,   iconBg: 'bg-purple-100',  iconColor: 'text-purple-600',  selBg: 'bg-purple-600',  selText: 'text-white', highlight: true },
  { id: 'GeneralLiability', label: 'General Liability',  sublabel: 'Responsabilidad civil',      icon: Handshake as PhosphorIcon,   iconBg: 'bg-fuchsia-100', iconColor: 'text-fuchsia-600', selBg: 'bg-fuchsia-600', selText: 'text-white' },
  { id: 'WorkersComp',      label: 'Workers Comp',       sublabel: 'Para tus empleados',         icon: HardHat as PhosphorIcon,     iconBg: 'bg-yellow-100',  iconColor: 'text-yellow-600',  selBg: 'bg-yellow-600',  selText: 'text-white' },
  { id: 'Vida',             label: 'Seguro de Vida',     sublabel: 'Tranquilidad a futuro',      icon: Heart as PhosphorIcon,       iconBg: 'bg-rose-100',    iconColor: 'text-rose-600',    selBg: 'bg-rose-500',    selText: 'text-white' },
  { id: 'Salud',            label: 'Seguro de Salud',    sublabel: 'Individual o familiar',      icon: Stethoscope as PhosphorIcon, iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', selBg: 'bg-emerald-600', selText: 'text-white' },
  { id: 'Medicare',         label: 'Medicare',           sublabel: '65+ años',                   icon: FirstAidKit as PhosphorIcon,  iconBg: 'bg-red-100',     iconColor: 'text-red-500',     selBg: 'bg-red-500',     selText: 'text-white' },
  { id: 'Dental',           label: 'Dental / Visión',    sublabel: 'Cuidado preventivo',         icon: Tooth as PhosphorIcon,       iconBg: 'bg-cyan-100',    iconColor: 'text-cyan-600',    selBg: 'bg-cyan-600',    selText: 'text-white' },
  { id: 'Mascotas',         label: 'Mascotas',           sublabel: 'Tu compañero peludo',        icon: PawPrint as PhosphorIcon,    iconBg: 'bg-amber-100',   iconColor: 'text-amber-600',   selBg: 'bg-amber-500',   selText: 'text-white' },
  { id: 'Umbrella',         label: 'Protección Extra',   sublabel: 'Cobertura adicional',        icon: Umbrella as PhosphorIcon,    iconBg: 'bg-slate-100',   iconColor: 'text-slate-600',   selBg: 'bg-slate-700',   selText: 'text-white' },
];

/* ─── Adaptive Questions ────────────────────────────────────────────────── */
type OptItem = { label: string; icon?: PhIcon };
type AdaptiveConfig = {
  q1: string; opts1: OptItem[]; key1: string;
  q2: string; opts2: OptItem[]; key2: string;
  q3?: string; opts3?: OptItem[]; key3?: string;
};

const ADAPTIVE: Record<InsType, AdaptiveConfig> = {
  Auto: {
    q1: '¿Qué tipo de vehículo tienes?', key1: 'vehiculo_tipo',
    opts1: [
      { label: 'Auto / Sedán', icon: Car },
      { label: 'Camioneta / Pickup', icon: Jeep },
      { label: 'SUV / Minivan', icon: Truck },
      { label: 'Eléctrico / EV', icon: Lightning },
      { label: 'Motocicleta', icon: Motorcycle },
    ],
    q2: '¿Cuántos vehículos quieres asegurar?', key2: 'num_vehiculos',
    opts2: [
      { label: '1 vehículo' },
      { label: '2 vehículos' },
      { label: '3 o más vehículos' },
    ],
    q3: '¿Cuántos conductores en la póliza?', key3: 'num_conductores',
    opts3: [
      { label: '1 conductor' },
      { label: '2 conductores' },
      { label: '3 o más conductores' },
    ],
  },
  AutoComercial: {
    q1: '¿Qué tipo de vehículo comercial tienes?', key1: 'vehiculo_comercial_tipo',
    opts1: [
      { label: 'Pick-up de trabajo', icon: Jeep },
      { label: 'Van de carga / Cargo van', icon: Van },
      { label: 'Camión de caja / Box truck', icon: Truck },
      { label: 'Camión de volteo / Dump truck', icon: Crane },
      { label: 'Plataforma / Flatbed', icon: TruckTrailer },
      { label: 'Food truck', icon: CookingPot },
      { label: 'Grúa / Tow truck', icon: FireTruck },
      { label: 'Bus / Shuttle', icon: Bus },
      { label: 'Semi / Tractor-trailer', icon: TruckTrailer },
    ],
    q2: '¿Para qué usas el vehículo?', key2: 'uso_comercial',
    opts2: [
      { label: 'Construcción / Contratista', icon: Hammer },
      { label: 'Landscaping / Jardinería', icon: Leaf },
      { label: 'Delivery / Entregas', icon: Package },
      { label: 'Mudanzas', icon: Truck },
      { label: 'Plomería / Electricidad / HVAC', icon: Wrench },
      { label: 'Food / Catering', icon: ForkKnife },
      { label: 'Transporte de personas', icon: Bus },
      { label: 'Limpieza / Servicios', icon: Broom },
    ],
    q3: '¿Cuántos vehículos comerciales?', key3: 'num_vehiculos_comerciales',
    opts3: [
      { label: '1 vehículo' },
      { label: '2 a 5 vehículos' },
      { label: '6 o más vehículos' },
    ],
  },
  Camiones: {
    q1: '¿Qué tipo de camión operas?', key1: 'camion_tipo',
    opts1: [
      { label: 'Tractor-trailer / Semi', icon: TruckTrailer },
      { label: 'Box truck', icon: Truck },
      { label: 'Flatbed', icon: TruckTrailer },
      { label: 'Refrigerado / Reefer', icon: Truck },
      { label: 'Dump truck / Volteo', icon: Crane },
      { label: 'Hot shot', icon: Truck },
      { label: 'Tanker / Cisterna', icon: Truck },
      { label: 'Tow truck / Grúa', icon: FireTruck },
    ],
    q2: '¿Cuál es tu situación de operación?', key2: 'operacion_tipo',
    opts2: [
      { label: 'Owner-operator con autoridad propia' },
      { label: 'Owner-operator leased a carrier' },
      { label: 'Flota (2-10 camiones)' },
      { label: 'Flota grande (10+ camiones)' },
      { label: 'Autoridad nueva (menos de 2 años)' },
    ],
    q3: '¿Qué tipo de carga transportas?', key3: 'carga_tipo',
    opts3: [
      { label: 'Carga general / Dry van', icon: Package },
      { label: 'Refrigerada / Perecederos' },
      { label: 'Materiales de construcción' },
      { label: 'Hazmat / Materiales peligrosos' },
      { label: 'Vehículos / Auto hauler' },
      { label: 'Carga pesada / Oversize' },
      { label: 'Mudanzas / Household goods' },
    ],
  },
  Mascotas: {
    q1: '¿Qué tipo de mascota tienes?', key1: 'mascota_tipo',
    opts1: [
      { label: 'Perro', icon: Dog },
      { label: 'Gato', icon: Cat },
      { label: 'Otra mascota', icon: PawPrint },
    ],
    q2: '¿Cuál es la raza de tu mascota?', key2: 'mascota_raza',
    opts2: [
      { label: 'Mestizo / Sin raza pura', icon: Dog },
      { label: 'Labrador Retriever' },
      { label: 'Golden Retriever' },
      { label: 'French Bulldog' },
      { label: 'Poodle / Caniche' },
      { label: 'Chihuahua' },
      { label: 'Pastor Alemán' },
      { label: 'Gato doméstico', icon: Cat },
      { label: 'Otra raza', icon: PawPrint },
    ],
  },
  Vida: {
    q1: '¿En qué rango de edad estás?', key1: 'edad_rango',
    opts1: [
      { label: '18 – 30 años' },
      { label: '31 – 45 años' },
      { label: '46 – 55 años' },
      { label: '56 – 65 años' },
      { label: '65+ años' },
    ],
    q2: '¿Cuál es tu situación familiar?', key2: 'situacion_familiar',
    opts2: [
      { label: 'Soltero/a', icon: User },
      { label: 'En pareja, sin hijos', icon: Handshake },
      { label: 'Con hijos', icon: UsersThree },
      { label: 'Cuido a mis padres', icon: Heart },
    ],
  },
  Salud: {
    q1: '¿Qué tipo de plan necesitas?', key1: 'plan_tipo',
    opts1: [
      { label: 'Solo para mí', icon: User },
      { label: 'Para mi familia', icon: UsersThree },
      { label: 'Para mis empleados', icon: Buildings },
      { label: 'Medicare (65+)', icon: FirstAidKit },
    ],
    q2: '¿Cuántas personas cubre el plan?', key2: 'plan_miembros',
    opts2: [
      { label: 'Solo yo' },
      { label: '2 personas' },
      { label: '3 a 4 personas' },
      { label: '5 o más' },
    ],
  },
  Dental: {
    q1: '¿Para quién es el seguro dental?', key1: 'dental_cobertura',
    opts1: [
      { label: 'Solo para mí', icon: User },
      { label: 'Para mí y mi pareja', icon: Handshake },
      { label: 'Para mi familia completa', icon: UsersThree },
      { label: 'Para un mayor de 65', icon: Heart },
    ],
    q2: '¿Cuándo fue tu última visita al dentista?', key2: 'ultima_visita_dentista',
    opts2: [
      { label: 'En los últimos 6 meses' },
      { label: 'Hace 1 año' },
      { label: 'Hace más de 2 años' },
      { label: 'Nunca / No recuerdo' },
    ],
  },
  Comercial: {
    q1: '¿Qué tipo de negocio tienes?', key1: 'negocio_tipo',
    opts1: [
      { label: 'Restaurante / Food', icon: ForkKnife },
      { label: 'Construcción / Trades', icon: Hammer },
      { label: 'Retail / Tienda', icon: Storefront },
      { label: 'Servicios / Oficina', icon: Briefcase },
      { label: 'Otro', icon: Package },
    ],
    q2: '¿Cuántos empleados tienes?', key2: 'negocio_empleados',
    opts2: [
      { label: 'Solo yo (self-employed)' },
      { label: '1 a 5 empleados' },
      { label: '6 a 20 empleados' },
      { label: 'Más de 20' },
    ],
  },
  Umbrella: {
    q1: '¿Qué seguros tienes actualmente?', key1: 'coberturas_actuales',
    opts1: [
      { label: 'Seguro de auto', icon: Car },
      { label: 'Seguro de hogar', icon: House },
      { label: 'Auto y hogar', icon: ShieldCheck },
      { label: 'Ninguno todavía' },
    ],
    q2: '¿Qué quieres proteger con el Umbrella?', key2: 'patrimonio',
    opts2: [
      { label: 'Mis ahorros', icon: ShieldCheck },
      { label: 'Mi casa / propiedad', icon: House },
      { label: 'Mi negocio', icon: Buildings },
      { label: 'Todo lo anterior', icon: Umbrella },
    ],
  },
  Paquete: {
    q1: '¿Qué tipo de propiedad tienes?', key1: 'tipo_propiedad',
    opts1: [
      { label: 'Casa propia', icon: House },
      { label: 'Condominio / Condo', icon: Buildings },
      { label: 'Townhouse', icon: House },
      { label: 'Casa en renta (renters)', icon: Key },
    ],
    q2: '¿Cuántos vehículos quieres asegurar?', key2: 'num_vehiculos_paquete',
    opts2: [
      { label: '1 vehículo' },
      { label: '2 vehículos' },
      { label: '3 o más vehículos' },
    ],
  },
  Hogar: {
    q1: '¿Qué tipo de propiedad es?', key1: 'tipo_propiedad_hogar',
    opts1: [
      { label: 'Casa unifamiliar', icon: House },
      { label: 'Condo / Townhouse', icon: Buildings },
      { label: 'Casa móvil / Manufactured', icon: House },
      { label: 'Multi-familia (2-4 unidades)', icon: Buildings },
    ],
    q2: '¿La propiedad es tuya o la estás comprando?', key2: 'propiedad_estado',
    opts2: [
      { label: 'Sí, es mía' },
      { label: 'La estoy comprando' },
      { label: 'Otra situación' },
    ],
  },
  Renters: {
    q1: '¿Qué tipo de vivienda rentas?', key1: 'vivienda_tipo',
    opts1: [
      { label: 'Apartamento', icon: Buildings },
      { label: 'Casa', icon: House },
      { label: 'Habitación', icon: Key },
      { label: 'Studio / Efficiency', icon: House },
    ],
    q2: '¿Tienes pertenencias de alto valor?', key2: 'alto_valor',
    opts2: [
      { label: 'Sí (electrónicos, joyas, instrumentos)' },
      { label: 'No, solo lo básico' },
    ],
  },
  Inundacion: {
    q1: '¿Qué tipo de propiedad necesita cobertura?', key1: 'propiedad_inundacion',
    opts1: [
      { label: 'Casa', icon: House },
      { label: 'Condominio', icon: Buildings },
      { label: 'Negocio', icon: Storefront },
      { label: 'Otra', icon: House },
    ],
    q2: '¿Tu propiedad está en zona de inundación?', key2: 'zona_inundacion',
    opts2: [
      { label: 'Sí, zona designada de riesgo' },
      { label: 'No estoy seguro/a' },
      { label: 'No, pero quiero protección' },
    ],
  },
  GeneralLiability: {
    q1: '¿Qué tipo de negocio tienes?', key1: 'negocio_tipo_gl',
    opts1: [
      { label: 'Restaurante / Food', icon: ForkKnife },
      { label: 'Construcción / Trades', icon: Hammer },
      { label: 'Retail / Tienda', icon: Storefront },
      { label: 'Servicios profesionales', icon: Briefcase },
      { label: 'Otro', icon: Package },
    ],
    q2: '¿Ingresos anuales estimados del negocio?', key2: 'ingresos_anuales',
    opts2: [
      { label: 'Menos de $100,000' },
      { label: '$100,000 a $500,000' },
      { label: '$500,000 a $1 millón' },
      { label: 'Más de $1 millón' },
    ],
  },
  WorkersComp: {
    q1: '¿En qué industria opera tu negocio?', key1: 'industria_wc',
    opts1: [
      { label: 'Construcción', icon: Hammer },
      { label: 'Restaurante / Food', icon: ForkKnife },
      { label: 'Retail / Tienda', icon: Storefront },
      { label: 'Limpieza / Mantenimiento', icon: Broom },
      { label: 'Servicios / Oficina', icon: Briefcase },
      { label: 'Otro', icon: Package },
    ],
    q2: '¿Cuántos empleados necesitan cobertura?', key2: 'empleados_wc',
    opts2: [
      { label: '1 a 5 empleados' },
      { label: '6 a 15 empleados' },
      { label: '16 a 50 empleados' },
      { label: 'Más de 50 empleados' },
    ],
  },
  Medicare: {
    q1: '¿Ya tienes Medicare Parte A y B?', key1: 'medicare_partes',
    opts1: [
      { label: 'Sí, tengo ambas', icon: ShieldCheck },
      { label: 'Solo tengo Parte A' },
      { label: 'Todavía no tengo Medicare' },
      { label: 'No estoy seguro/a' },
    ],
    q2: '¿Qué te interesa más?', key2: 'medicare_interes',
    opts2: [
      { label: 'Plan Suplemento (Medigap)' },
      { label: 'Medicare Advantage' },
      { label: 'Plan de medicamentos (Part D)' },
      { label: 'No sé, oriéntame', icon: Headset },
    ],
  },
};

/* ─── Optional Step Fields (for "write details" option) ─────────────────── */
type ExtraField =
  | { type: 'vin';     key: string; label: string }
  | { type: 'date';    key: string; label: string }
  | { type: 'chips';   key: string; label: string; options: string[] }
  | { type: 'address'; key: string; label: string };

const OPTIONAL_FIELDS: Partial<Record<InsType, ExtraField[]>> = {
  Auto: [
    { type: 'vin',     key: 'vin',             label: 'Número VIN del vehículo' },
    { type: 'date',    key: 'fecha_nacimiento', label: 'Tu fecha de nacimiento' },
    { type: 'address', key: 'direccion',        label: 'Dirección donde resides (para tarifa)' },
  ],
  AutoComercial: [
    { type: 'vin',     key: 'vin',              label: 'VIN del vehículo principal' },
    { type: 'date',    key: 'fecha_nacimiento', label: 'Fecha de nacimiento del conductor principal' },
    { type: 'address', key: 'direccion_negocio', label: 'Dirección del negocio' },
  ],
  Camiones: [
    { type: 'vin',     key: 'vin',              label: 'VIN del camión principal' },
    { type: 'address', key: 'direccion_negocio', label: 'Dirección de la base de operaciones' },
    { type: 'chips',   key: 'mc_dot',           label: '¿Tienes número MC/DOT?',
      options: ['Sí, tengo MC y DOT activos', 'Solo DOT', 'Estoy en proceso de obtenerlos', 'No tengo todavía'] },
  ],
  Mascotas: [
    { type: 'chips', key: 'mascota_edad', label: '¿Cuántos años tiene tu mascota?',
      options: ['Cachorro (menos de 1 año)', 'Joven (1 a 5 años)', 'Adulto (5 a 10 años)', 'Senior (más de 10 años)'] },
  ],
  Vida: [
    { type: 'date',  key: 'fecha_nacimiento', label: 'Tu fecha de nacimiento' },
    { type: 'chips', key: 'fumador',          label: '¿Eres fumador actualmente?',
      options: ['No fumo', 'Dejé de fumar', 'Fumo ocasionalmente', 'Fumo diario'] },
  ],
  Salud: [
    { type: 'date',  key: 'fecha_nacimiento', label: 'Tu fecha de nacimiento' },
  ],
  Paquete: [
    { type: 'address', key: 'direccion_propiedad', label: 'Dirección de la propiedad' },
    { type: 'vin',     key: 'vin',                 label: 'VIN del vehículo' },
    { type: 'date',    key: 'fecha_nacimiento',    label: 'Tu fecha de nacimiento' },
  ],
  Hogar: [
    { type: 'address', key: 'direccion_propiedad', label: 'Dirección de la propiedad' },
  ],
  Renters: [
    { type: 'address', key: 'direccion_rental',    label: 'Dirección de tu vivienda rentada' },
  ],
  Inundacion: [
    { type: 'address', key: 'direccion_propiedad', label: 'Dirección de la propiedad' },
  ],
  Comercial: [
    { type: 'address', key: 'direccion_negocio',   label: 'Dirección del negocio' },
  ],
  GeneralLiability: [
    { type: 'address', key: 'direccion_negocio',   label: 'Dirección del negocio' },
  ],
  WorkersComp: [
    { type: 'address', key: 'direccion_negocio',   label: 'Dirección del negocio' },
  ],
  Medicare: [
    { type: 'date',  key: 'fecha_nacimiento', label: 'Tu fecha de nacimiento' },
  ],
};

/* ─── Static Options ────────────────────────────────────────────────────── */
const TIMELINE: { label: string; value: string; score: number; icon?: PhIcon }[] = [
  { label: 'Hoy mismo',       value: 'Hoy mismo',       score: 3, icon: Lightning },
  { label: 'Esta semana',     value: 'Esta semana',     score: 2, icon: Calendar },
  { label: 'Este mes',        value: 'Este mes',        score: 1, icon: Calendar },
  { label: 'Solo explorando', value: 'Solo explorando', score: -1 },
];

const TIENE_SEGURO: { label: string; value: string; score: number; icon?: PhIcon }[] = [
  { label: 'Sí, tengo seguro actualmente', value: 'Sí',     score: 1, icon: ShieldCheck },
  { label: 'No, nunca he tenido',           value: 'No',     score: 0 },
  { label: 'Tuve pero ya venció',           value: 'Venció', score: 0 },
];

const MEJOR_HORA: { label: string; value: string; icon?: PhIcon }[] = [
  { label: 'Mañana (9am–12pm)',  value: 'Mañana' },
  { label: 'Tarde (12pm–5pm)',   value: 'Tarde' },
  { label: 'Noche (5pm–9pm)',    value: 'Noche' },
  { label: 'Cualquier hora',     value: 'Cualquier hora', icon: Clock },
];

const FUENTES = ['Google', 'Instagram', 'Facebook', 'Referido/a', 'Otro'];

const INITIAL: QuoteData = {
  tipo_seguro: '', zip_code: '', estado_us: '', ciudad: '',
  detalles: {}, timeline: '', tiene_seguro: '', fecha_vencimiento: '',
  nombre: '', email: '', telefono: '',
  mejor_hora: '', fuente: '', tcpa_consent: false,
};

/* ─── Helpers ───────────────────────────────────────────────────────────── */
const VIN_REGEX = /^[A-HJ-NPR-Z0-9]{17}$/i;
const ADDRESS_REGEX = /\d+.*[a-zA-Z]{2,}/;

function calcAge(dateStr: string): number | null {
  const d = new Date(dateStr);
  if (isNaN(d.getTime()) || d.getFullYear() < 1920) return null;
  const today = new Date();
  let age = today.getFullYear() - d.getFullYear();
  if (today.getMonth() < d.getMonth() || (today.getMonth() === d.getMonth() && today.getDate() < d.getDate())) age--;
  return age >= 0 && age <= 120 ? age : null;
}

function isValidDate(dateStr: string): boolean {
  if (!dateStr) return false;
  const age = calcAge(dateStr);
  return age !== null && age >= 16 && age <= 120;
}

function calcScore(d: QuoteData): number {
  let s = 0;
  s += TIMELINE.find(t => t.value === d.timeline)?.score ?? 0;
  s += TIENE_SEGURO.find(t => t.value === d.tiene_seguro)?.score ?? 0;
  if (['Vida', 'Salud', 'Comercial', 'Paquete', 'GeneralLiability', 'WorkersComp'].includes(d.tipo_seguro)) s += 2; else s += 1;
  if (d.telefono.replace(/\D/g, '').length >= 10) s += 2;
  if (d.detalles.vin && VIN_REGEX.test(d.detalles.vin)) s += 2;
  if (d.detalles.direccion || d.detalles.direccion_propiedad || d.detalles.direccion_negocio) s += 1;
  if (d.tipo_seguro === 'Paquete') s += 2;
  if (d.fecha_vencimiento) s += 1;
  const sit = d.detalles.situacion_familiar ?? '';
  if (sit.includes('hijos') || sit.includes('padres')) s += 1;
  return Math.max(0, s);
}

async function decodeVin(vin: string): Promise<string> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const r = await fetch(`https://vpic.nhtsa.dot.gov/api/vehicles/decodevin/${vin}?format=json`, { signal: controller.signal });
    clearTimeout(timeout);
    const j = await r.json();
    const res: Array<{ Variable: string; Value: string }> = j.Results ?? [];
    const get = (n: string) => res.find(r => r.Variable === n)?.Value ?? '';
    const make = get('Make'); const model = get('Model'); const year = get('Model Year');
    return make && model && year ? `${year} ${make} ${model}` : '';
  } catch { return ''; }
}

async function searchMapbox(query: string): Promise<string[]> {
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  if (!token || query.length < 3) return [];
  try {
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?country=us&types=address&autocomplete=true&access_token=${token}&language=es&limit=5`;
    const r = await fetch(url);
    const j = await r.json();
    return (j.features ?? []).map((f: { place_name: string }) => f.place_name);
  } catch { return []; }
}

function buildWhatsAppMsg(d: QuoteData): string {
  const lines = [
    `Hola María Fernanda, soy ${d.nombre.trim()}.`,
    '',
    `Solicité cotización de ${d.tipo_seguro ? TIPO_LABEL[d.tipo_seguro as InsType] : 'seguro'}.`,
  ];
  if (d.ciudad && d.estado_us) lines.push(`Ubicación: ${d.ciudad}, ${d.estado_us}`);
  if (d.timeline) lines.push(`Necesito cobertura: ${d.timeline}`);
  if (d.telefono) lines.push(`Mi teléfono: ${d.telefono}`);
  if (d.email) lines.push(`Mi email: ${d.email}`);
  if (d.mejor_hora) lines.push(`Mejor hora para contactarme: ${d.mejor_hora}`);
  return lines.join('\n');
}

/* ─── Sub-components ─────────────────────────────────────────────────────── */
function ProgressBar({ total, current }: { total: number; current: number }) {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div className="flex items-center gap-3 flex-1">
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-slate-800 rounded-full transition-all duration-500 ease-out" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-slate-400 font-medium tabular-nums">{current + 1}/{total}</span>
    </div>
  );
}

function Chip({ label, selected, onClick, icon: Icon }: {
  label: string; selected: boolean; onClick: () => void; icon?: PhIcon;
}) {
  return (
    <button
      type="button" onClick={onClick}
      className={`w-full text-left px-4 py-3 rounded-2xl border-2 text-sm font-medium transition-all leading-snug flex items-center gap-3 ${
        selected
          ? 'border-slate-800 bg-slate-800 text-white'
          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
      }`}
    >
      <span className={`w-4 h-4 shrink-0 rounded-full border-2 flex items-center justify-center transition-all ${
        selected ? 'border-white bg-white' : 'border-slate-300'
      }`}>
        {selected && <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />}
      </span>
      {Icon && <Icon className={`w-4.5 h-4.5 shrink-0 ${selected ? 'text-white' : 'text-slate-400'}`} weight="regular" />}
      {label}
    </button>
  );
}

function VinField({ value, decoded, onChange, onDecoded, error: externalError }: {
  value: string; decoded: string;
  onChange: (v: string) => void; onDecoded: (v: string) => void; error?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleChange(raw: string) {
    const v = raw.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '').slice(0, 17);
    onChange(v); onDecoded(''); setError('');
    if (v.length === 17) {
      if (!VIN_REGEX.test(v)) { setError('VIN inválido. Verifica los caracteres.'); return; }
      setLoading(true);
      const result = await decodeVin(v);
      setLoading(false);
      if (result) onDecoded(result);
      else onDecoded('VIN registrado');
    }
  }

  return (
    <div>
      <div className="relative">
        <CreditCard weight="duotone" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        {loading && <CircleNotch weight="bold" className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />}
        <input
          type="text" value={value} onChange={e => handleChange(e.target.value)}
          placeholder="Ej. 1HGBH41JXMN109186" maxLength={17}
          className={`w-full pl-11 pr-10 py-3.5 border-2 rounded-2xl text-sm font-mono tracking-wider focus:outline-none transition-colors ${
            value.length === 17 && !error && !loading
              ? 'border-emerald-400 bg-emerald-50 focus:border-emerald-500'
              : externalError ? 'border-amber-400 bg-amber-50/50 focus:border-amber-500'
              : 'border-slate-200 focus:border-slate-700'
          }`}
        />
      </div>
      <div className="flex justify-between items-center mt-1 px-1">
        <span className={`text-xs ${value.length === 17 ? 'text-emerald-600' : 'text-slate-400'}`}>{value.length}/17</span>
        {decoded && <span className="text-xs text-emerald-600 font-medium">✓ {decoded}</span>}
        {error && <span className="text-xs text-red-500">{error}</span>}
      </div>
      <p className="text-xs text-slate-400 mt-1 px-1">Lo encuentras en el tablero o en la puerta del conductor.</p>
    </div>
  );
}

function AddressField({ value, onChange, error: externalError }: { value: string; onChange: (v: string) => void; error?: string }) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hasToken = !!process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  function handleInput(v: string) {
    onChange(v); setSuggestions([]);
    if (!hasToken) return;
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(async () => {
      const results = await searchMapbox(v);
      setSuggestions(results); setOpen(results.length > 0);
    }, 350);
  }

  return (
    <div className="relative">
      <div className="relative">
        <MapPin weight="duotone" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text" value={value} onChange={e => handleInput(e.target.value)}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="123 Main St, Miami, FL 33101"
          autoComplete="off"
          className={`w-full pl-11 py-3.5 border-2 rounded-2xl text-sm focus:outline-none focus:border-slate-700 transition-colors ${
            externalError ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'
          }`}
        />
      </div>
      {open && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-2xl shadow-lg overflow-hidden">
          {suggestions.map((s, i) => (
            <button key={i} type="button" onMouseDown={() => { onChange(s); setSuggestions([]); setOpen(false); }}
              className="w-full text-left px-4 py-3 text-sm text-slate-700 hover:bg-slate-50 border-b border-slate-100 last:border-0 flex items-start gap-2">
              <MapPin weight="duotone" className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />{s}
            </button>
          ))}
        </div>
      )}
      <p className="text-xs text-slate-400 mt-1 px-1">
        {hasToken ? 'Escribe para ver sugerencias.' : 'Escribe tu dirección completa incluyendo ciudad y estado.'}
      </p>
    </div>
  );
}

/* ─── Main ───────────────────────────────────────────────────────────────── */
export interface QuoteModalProps {
  open: boolean; onClose: () => void; initialType?: InsType;
}

export default function QuoteModal({ open, onClose, initialType }: QuoteModalProps) {
  const pathname = usePathname();
  const pageLang = pathname?.startsWith('/en') ? 'en' : 'es';

  /* State */
  const [step, setStep]         = useState(0);
  const [data, setData]         = useState<QuoteData>(INITIAL);
  const [visible, setVisible]   = useState(true);
  const [zipLoading, setZipLoading] = useState(false);
  const [zipMsg, setZipMsg]     = useState('');
  const [vinDecoded, setVinDecoded] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitErr, setSubmitErr]   = useState('');
  const [success, setSuccess]   = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [shaking, setShaking]       = useState(false);

  // Step 5 optional sub-state
  const [optionalChoice, setOptionalChoice] = useState<'upload' | 'manual' | null>(null);
  const [uploadedFiles, setUploadedFiles]   = useState<File[]>([]);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const TOTAL_STEPS = 6; // 0-5

  useEffect(() => {
    if (open) {
      setStep(0); setData({ ...INITIAL, tipo_seguro: initialType ?? '' });
      setVisible(true); setSuccess(false); setSubmitErr(''); setZipMsg(''); setVinDecoded('');
      setShowErrors(false); setShaking(false);
      setOptionalChoice(null); setUploadedFiles([]);
    }
  }, [open, initialType]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.dataset.quoteOpen = open ? 'true' : '';
    return () => { document.body.style.overflow = ''; document.body.dataset.quoteOpen = ''; };
  }, [open]);

  async function fade(fn: () => void) {
    setVisible(false);
    await new Promise(r => setTimeout(r, 160));
    fn(); setVisible(true);
  }

  /* Navigation */
  const next = () => {
    if (!canNext) {
      setShowErrors(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      const firstErr = document.querySelector('[data-field-error="true"]');
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setShowErrors(false);
    fade(() => setStep(s => s + 1));
  };
  const back = () => {
    if (step === 5 && optionalChoice !== null) {
      setOptionalChoice(null);
      return;
    }
    fade(() => setStep(s => s - 1));
  };

  function set<K extends keyof QuoteData>(k: K, v: QuoteData[K]) { setData(d => ({ ...d, [k]: v })); }
  function setDetail(k: string, v: string) { setData(d => ({ ...d, detalles: { ...d.detalles, [k]: v } })); }

  async function lookupZip(zip: string) {
    setZipLoading(true); setZipMsg('');
    try {
      const r = await fetch(`https://api.zippopotam.us/us/${zip}`);
      if (!r.ok) throw new Error();
      const j = await r.json(); const p = j.places?.[0];
      if (p) { setData(d => ({ ...d, estado_us: p['state'], ciudad: p['place name'] })); setZipMsg(`✓ ${p['place name']}, ${p['state abbreviation']}`); }
    } catch { setZipMsg('ZIP no reconocido. Puedes continuar igual.'); }
    finally { setZipLoading(false); }
  }

  const [uploadErr, setUploadErr] = useState('');

  /* File handling */
  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const maxSize = 5 * 1024 * 1024; // 5MB
    const rejected = files.filter(f => f.size > maxSize);
    const valid = files.filter(f => f.size <= maxSize);
    if (rejected.length > 0) setUploadErr(`${rejected.length} archivo(s) superan 5 MB y no se agregaron.`);
    else setUploadErr('');
    setUploadedFiles(prev => [...prev, ...valid].slice(0, 4));
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function removeFile(index: number) {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  }

  /* Submit */
  async function submit() {
    setSubmitting(true); setSubmitErr('');
    try {
      // Upload files if any
      let archivos: { path: string; originalName: string }[] = [];
      let uploadFailed = 0;
      if (uploadedFiles.length > 0) {
        setUploadingFiles(true);
        for (const file of uploadedFiles) {
          try {
            const fd = new FormData();
            fd.append('file', file);
            const uploadRes = await fetch('/api/upload', { method: 'POST', body: fd });
            if (uploadRes.ok) {
              const uploadData = await uploadRes.json();
              archivos.push({ path: uploadData.path, originalName: uploadData.originalName });
            } else { uploadFailed++; }
          } catch { uploadFailed++; }
        }
        setUploadingFiles(false);
        if (uploadFailed > 0 && archivos.length === 0) {
          setSubmitErr('No se pudieron subir los documentos. Tu solicitud se enviará sin ellos.');
        }
      }

      const res = await fetch('/api/leads', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre: data.nombre, email: data.email, telefono: data.telefono,
          tipo_seguro: data.tipo_seguro ? TIPO_LABEL[data.tipo_seguro as InsType] : '',
          zip_code: data.zip_code, estado_us: data.estado_us, ciudad: data.ciudad,
          timeline: data.timeline, tiene_seguro: data.tiene_seguro,
          lead_score: calcScore(data),
          detalles: {
            ...data.detalles,
            vin_decoded: vinDecoded,
            mejor_hora: data.mejor_hora || undefined,
            fuente: data.fuente || undefined,
            fecha_vencimiento: data.fecha_vencimiento || undefined,
            archivos: archivos.length > 0 ? archivos : undefined,
          },
          nivel_proteccion: '',
          lang: pageLang,
          tcpa_consent: data.tcpa_consent,
          consent_timestamp: new Date().toISOString(),
          tcpa_text: 'Al enviar, consientes que Maria Fernanda Insurance Consulting te contacte al teléfono y correo proporcionados, incluyendo mensajes de texto y llamadas, para fines relacionados con seguros. El consentimiento no es condición de compra.',
        }),
      });
      if (!res.ok) { const d = await res.json(); setSubmitErr(d.error ?? 'Error al enviar. Intenta de nuevo.'); return; }
      pushGTMEvent({
        event: 'quote_submitted',
        insurance_type: data.tipo_seguro,
        estado_us: data.estado_us || 'unknown',
        timeline: data.timeline,
        lead_score: calcScore(data),
        page_lang: pageLang,
      });
      await fade(() => setSuccess(true));
    } catch { setSubmitErr('Error de conexión. Intenta de nuevo.'); }
    finally { setSubmitting(false); setUploadingFiles(false); }
  }

  /* Derived */
  const aq = data.tipo_seguro ? ADAPTIVE[data.tipo_seguro as InsType] : null;
  const optFields: ExtraField[] = data.tipo_seguro ? (OPTIONAL_FIELDS[data.tipo_seguro as InsType] ?? []) : [];

  const canNext = (() => {
    if (step === 0) return !!data.tipo_seguro;
    if (step === 1) return data.zip_code.length === 5;
    if (step === 2) {
      if (!aq) return false;
      const has1 = !!data.detalles[aq.key1];
      const has2 = !!data.detalles[aq.key2];
      const has3 = aq.key3 ? !!data.detalles[aq.key3] : true;
      return has1 && has2 && has3;
    }
    if (step === 3) return !!data.timeline && !!data.tiene_seguro;
    if (step === 4) {
      return !!data.nombre.trim() && !!data.email.trim()
        && data.telefono.replace(/\D/g, '').length >= 10
        && !!data.mejor_hora && !!data.fuente && data.tcpa_consent;
    }
    return true; // step 5 is optional
  })();

  if (!open) return null;

  const waLink = `https://wa.me/19082280973?text=${encodeURIComponent(buildWhatsAppMsg(data))}`;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[93vh] flex flex-col">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0 gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {step > 0 && !success && (
              <button onClick={back} className="w-10 h-10 min-w-[44px] min-h-[44px] rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors">
                <CaretLeft weight="bold" className="w-4 h-4" />
              </button>
            )}
            {!success && <ProgressBar total={TOTAL_STEPS} current={step} />}
          </div>
          <button onClick={onClose} className="w-10 h-10 min-w-[44px] min-h-[44px] rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors shrink-0">
            <X weight="bold" className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 transition-all duration-200"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(10px)' }}>

          {/* ───── Success ───── */}
          {success && (
            <div className="text-center py-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 bg-emerald-100">
                <Check weight="bold" className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                {`¡Listo, ${data.nombre.split(' ')[0]}!`}
              </h2>
              <p className="text-2xl font-bold text-slate-800 mb-2">Ya recibí tu solicitud.</p>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                Te contactaré pronto con opciones personalizadas de <strong>{data.tipo_seguro ? TIPO_LABEL[data.tipo_seguro as InsType] : 'seguro'}</strong>
                {data.estado_us ? ` en ${data.estado_us}` : ''}.
              </p>
              <div className="bg-slate-50 rounded-2xl p-4 text-left text-xs text-slate-500 mb-6 space-y-1.5">
                <p className="font-semibold text-slate-700 text-sm mb-2">Próximos pasos:</p>
                <p>1. Reviso tu perfil y busco las mejores opciones</p>
                <p>2. Te presento 2 a 3 opciones sin presión</p>
                <p>3. Tú decides cuándo y si contratar</p>
              </div>

              {/* WhatsApp button */}
              <a href={waLink} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-2xl transition-colors mb-3">
                <WhatsappLogo weight="fill" className="w-5 h-5" />
                Escribirme por WhatsApp
              </a>
              <button onClick={onClose} className="w-full py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-2xl transition-colors">
                Cerrar
              </button>
            </div>
          )}

          {/* ───── Step 0: Insurance Type ───── */}
          {!success && step === 0 && (
            <>
              <h2 className="text-xl font-bold text-slate-800 mb-1">¿Qué quieres proteger?</h2>
              <p className="text-slate-500 text-sm mb-5">Elige el tipo de seguro y te guiamos paso a paso.</p>
              <div className="grid grid-cols-3 gap-2.5" data-field-error={showErrors && !data.tipo_seguro ? 'true' : undefined}>
                {INSURANCE_OPTIONS.map(opt => {
                  const Icon = opt.icon; const sel = data.tipo_seguro === opt.id;
                  return (
                    <button key={opt.id} type="button" onClick={() => { set('tipo_seguro', opt.id); setShowErrors(false); }}
                      className={`relative flex flex-col items-center gap-2 p-3 rounded-2xl border-2 text-center transition-all duration-200 ${
                        sel ? `${opt.selBg} border-transparent shadow-md scale-[1.03]` : showErrors && !data.tipo_seguro ? 'border-amber-300 bg-amber-50/50 hover:border-amber-400' : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-sm'
                      }`}>
                      {opt.highlight && !sel && (
                        <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-orange-400 rounded-full border-2 border-white" />
                      )}
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${sel ? 'bg-white/20' : opt.iconBg}`}>
                        <Icon weight="duotone" className={`w-5 h-5 ${sel ? 'text-white' : opt.iconColor}`} />
                      </div>
                      <p className={`text-[11px] font-semibold leading-tight ${sel ? 'text-white' : 'text-slate-800'}`}>{opt.label}</p>
                    </button>
                  );
                })}
              </div>
              {showErrors && !data.tipo_seguro && <p className="text-xs text-amber-600 mt-2 px-1">Selecciona un tipo de seguro para continuar</p>}
            </>
          )}

          {/* ───── Step 1: ZIP ───── */}
          {!success && step === 1 && (
            <>
              <h2 className="text-xl font-bold text-slate-800 mb-1">¿Cuál es tu código postal?</h2>
              <p className="text-slate-500 text-sm mb-5">Atendemos New Jersey y Pennsylvania. El precio varía por zona.</p>
              <div className="relative mb-3" data-field-error={showErrors && data.zip_code.length !== 5 ? 'true' : undefined}>
                <MapPin weight="duotone" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                {zipLoading && <CircleNotch weight="bold" className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 animate-spin" />}
                <input type="text" inputMode="numeric" maxLength={5} autoComplete="postal-code"
                  placeholder="ej. 07001" value={data.zip_code}
                  onChange={e => {
                    const v = e.target.value.replace(/\D/g, '').slice(0, 5);
                    set('zip_code', v); setData(d => ({ ...d, estado_us: '', ciudad: '' })); setZipMsg('');
                    if (v.length === 5) lookupZip(v);
                    if (showErrors) setShowErrors(false);
                  }}
                  className={`w-full pl-10 pr-10 py-4 text-xl font-semibold border-2 rounded-2xl focus:outline-none focus:border-slate-700 tracking-widest transition-colors ${
                    showErrors && data.zip_code.length !== 5 ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'
                  }`}
                />
              </div>
              {showErrors && data.zip_code.length !== 5 && <p className="text-xs text-amber-600 mb-3 px-1">Ingresa un código postal de 5 dígitos</p>}
              {zipMsg && (
                <div className={`text-sm px-3 py-2 rounded-xl mb-3 ${zipMsg.startsWith('✓') ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-amber-700 bg-amber-50 border border-amber-200'}`}>{zipMsg}</div>
              )}
              <p className="text-xs text-slate-400">Tu ubicación es privada. Solo la usamos para encontrar tarifas disponibles en tu área.</p>
            </>
          )}

          {/* ───── Step 2: Adaptive Questions ───── */}
          {!success && step === 2 && aq && (
            <>
              <h2 className="text-xl font-bold text-slate-800 mb-5">Cuéntame un poco más</h2>

              <p className="text-sm font-semibold text-slate-700 mb-2.5">{aq.q1}</p>
              <div className="space-y-2 mb-1" data-field-error={showErrors && !data.detalles[aq.key1] ? 'true' : undefined}>
                {aq.opts1.map(o => <Chip key={o.label} label={o.label} icon={o.icon} selected={data.detalles[aq.key1] === o.label} onClick={() => { setDetail(aq.key1, o.label); setShowErrors(false); }} />)}
              </div>
              {showErrors && !data.detalles[aq.key1] && <p className="text-xs text-amber-600 mb-4 px-1">Selecciona una opción</p>}
              {(!showErrors || data.detalles[aq.key1]) && <div className="mb-6" />}

              <p className="text-sm font-semibold text-slate-700 mb-2.5">{aq.q2}</p>
              <div className="space-y-2" data-field-error={showErrors && !data.detalles[aq.key2] ? 'true' : undefined}>
                {aq.opts2.map(o => <Chip key={o.label} label={o.label} icon={o.icon} selected={data.detalles[aq.key2] === o.label} onClick={() => { setDetail(aq.key2, o.label); setShowErrors(false); }} />)}
              </div>
              {showErrors && !data.detalles[aq.key2] && <p className="text-xs text-amber-600 mt-1 px-1">Selecciona una opción</p>}

              {/* Optional Q3 */}
              {aq.q3 && aq.opts3 && aq.key3 && (
                <>
                  {(!showErrors || data.detalles[aq.key2]) && <div className="mb-6" />}
                  <p className="text-sm font-semibold text-slate-700 mb-2.5">{aq.q3}</p>
                  <div className="space-y-2" data-field-error={showErrors && !data.detalles[aq.key3] ? 'true' : undefined}>
                    {aq.opts3.map(o => <Chip key={o.label} label={o.label} icon={o.icon} selected={data.detalles[aq.key3!] === o.label} onClick={() => { setDetail(aq.key3!, o.label); setShowErrors(false); }} />)}
                  </div>
                  {showErrors && !data.detalles[aq.key3] && <p className="text-xs text-amber-600 mt-1 px-1">Selecciona una opción</p>}
                </>
              )}
            </>
          )}

          {/* ───── Step 3: Intent ───── */}
          {!success && step === 3 && (
            <>
              <h2 className="text-xl font-bold text-slate-800 mb-5">Sobre tu cobertura</h2>

              <p className="text-sm font-semibold text-slate-700 mb-2.5">¿Cuándo necesitas la cobertura?</p>
              <div className="space-y-2 mb-1" data-field-error={showErrors && !data.timeline ? 'true' : undefined}>
                {TIMELINE.map(o => <Chip key={o.value} label={o.label} icon={o.icon} selected={data.timeline === o.value} onClick={() => { set('timeline', o.value); setShowErrors(false); }} />)}
              </div>
              {showErrors && !data.timeline && <p className="text-xs text-amber-600 mb-4 px-1">Selecciona cuándo necesitas la cobertura</p>}
              {(!showErrors || data.timeline) && <div className="mb-6" />}

              <p className="text-sm font-semibold text-slate-700 mb-2.5">¿Tienes seguro actualmente?</p>
              <div className="space-y-2" data-field-error={showErrors && !data.tiene_seguro ? 'true' : undefined}>
                {TIENE_SEGURO.map(o => <Chip key={o.value} label={o.label} icon={o.icon} selected={data.tiene_seguro === o.value} onClick={() => { set('tiene_seguro', o.value); setShowErrors(false); }} />)}
              </div>
              {showErrors && !data.tiene_seguro && <p className="text-xs text-amber-600 mt-1 px-1">Selecciona una opción</p>}

              {/* Conditional: policy expiration date */}
              {data.tiene_seguro === 'Sí' && (
                <div className="mt-6">
                  <p className="text-sm font-semibold text-slate-700 mb-2.5">¿Cuándo vence tu póliza actual?</p>
                  <div className="relative">
                    <Calendar weight="duotone" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input type="date" value={data.fecha_vencimiento}
                      onChange={e => set('fecha_vencimiento', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-11 py-3.5 border-2 rounded-2xl text-sm focus:outline-none focus:border-slate-700 transition-colors border-slate-200"
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-1 px-1">Opcional. Nos ayuda a preparar tu cotización a tiempo.</p>
                </div>
              )}
            </>
          )}

          {/* ───── Step 4: Contact ───── */}
          {!success && step === 4 && (
            <>
              <h2 className="text-xl font-bold text-slate-800 mb-1">¿Cómo te contactamos?</h2>
              <p className="text-slate-500 text-sm mb-5">Te contactaré con opciones personalizadas. Sin spam.</p>
              <div className="space-y-3 mb-5">
                <div data-field-error={showErrors && !data.nombre.trim() ? 'true' : undefined}>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Tu nombre completo *</label>
                  <input type="text" autoComplete="name" placeholder="Maria García" value={data.nombre} onChange={e => { set('nombre', e.target.value); if (showErrors) setShowErrors(false); }}
                    className={`w-full px-4 py-3 border-2 rounded-2xl text-sm focus:outline-none focus:border-slate-700 transition-colors ${
                      showErrors && !data.nombre.trim() ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'
                    }`} />
                  {showErrors && !data.nombre.trim() && <p className="text-xs text-amber-600 mt-1 px-1">Ingresa tu nombre</p>}
                </div>
                <div data-field-error={showErrors && data.telefono.replace(/\D/g, '').length < 10 ? 'true' : undefined}>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Teléfono *</label>
                  <div className="relative">
                    <Phone weight="duotone" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="tel" autoComplete="tel" placeholder="(908) 555-1234" value={data.telefono} onChange={e => { set('telefono', e.target.value); if (showErrors) setShowErrors(false); }}
                      className={`w-full pl-11 px-4 py-3 border-2 rounded-2xl text-sm focus:outline-none focus:border-slate-700 transition-colors ${
                        showErrors && data.telefono.replace(/\D/g, '').length < 10 ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'
                      }`} />
                  </div>
                  {showErrors && data.telefono.replace(/\D/g, '').length < 10 && <p className="text-xs text-amber-600 mt-1 px-1">Ingresa un teléfono válido (10 dígitos)</p>}
                </div>
                <div data-field-error={showErrors && !data.email.trim() ? 'true' : undefined}>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5">Email *</label>
                  <div className="relative">
                    <EnvelopeSimple weight="duotone" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="email" autoComplete="email" placeholder="maria@email.com" value={data.email} onChange={e => { set('email', e.target.value); if (showErrors) setShowErrors(false); }}
                      className={`w-full pl-11 px-4 py-3 border-2 rounded-2xl text-sm focus:outline-none focus:border-slate-700 transition-colors ${
                        showErrors && !data.email.trim() ? 'border-amber-400 bg-amber-50/50' : 'border-slate-200'
                      }`} />
                  </div>
                  {showErrors && !data.email.trim() && <p className="text-xs text-amber-600 mt-1 px-1">Ingresa tu email</p>}
                </div>
              </div>

              {/* Mejor hora */}
              <p className="text-sm font-semibold text-slate-700 mb-2.5">¿Mejor hora para contactarte? *</p>
              <div className="grid grid-cols-2 gap-2 mb-1" data-field-error={showErrors && !data.mejor_hora ? 'true' : undefined}>
                {MEJOR_HORA.map(o => (
                  <button key={o.value} type="button" onClick={() => { set('mejor_hora', o.value); if (showErrors) setShowErrors(false); }}
                    className={`px-3 py-2.5 rounded-xl border-2 text-xs font-medium transition-all text-center ${
                      data.mejor_hora === o.value ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                    }`}>
                    {o.label}
                  </button>
                ))}
              </div>
              {showErrors && !data.mejor_hora && <p className="text-xs text-amber-600 mb-4 px-1">Selecciona una opción</p>}
              {(!showErrors || data.mejor_hora) && <div className="mb-4" />}

              {/* Fuente */}
              <p className="text-sm font-semibold text-slate-700 mb-2.5">¿Cómo nos encontraste? *</p>
              <div className="flex flex-wrap gap-2 mb-1" data-field-error={showErrors && !data.fuente ? 'true' : undefined}>
                {FUENTES.map(f => (
                  <button key={f} type="button" onClick={() => { set('fuente', f); if (showErrors) setShowErrors(false); }}
                    className={`px-3.5 py-2 rounded-full border-2 text-xs font-medium transition-all ${
                      data.fuente === f ? 'border-slate-800 bg-slate-800 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                    }`}>
                    {f}
                  </button>
                ))}
              </div>
              {showErrors && !data.fuente && <p className="text-xs text-amber-600 mb-4 px-1">Selecciona una opción</p>}
              {(!showErrors || data.fuente) && <div className="mb-4" />}

              {/* TCPA Checkbox */}
              <label className="flex items-start gap-3 cursor-pointer" data-field-error={showErrors && !data.tcpa_consent ? 'true' : undefined}>
                <input type="checkbox" checked={data.tcpa_consent}
                  onChange={e => { set('tcpa_consent', e.target.checked); if (showErrors) setShowErrors(false); }}
                  className={`mt-1 w-4 h-4 rounded border-2 text-slate-800 focus:ring-slate-800 transition-colors ${
                    showErrors && !data.tcpa_consent ? 'border-amber-400' : 'border-slate-300'
                  }`} />
                <span className="text-xs text-slate-500 leading-relaxed">
                  Acepto que <strong>Maria Fernanda Insurance Consulting</strong> me contacte al teléfono y correo proporcionados, incluyendo mensajes de texto y llamadas, para fines relacionados con seguros. El consentimiento no es condición de compra. <a href="/es/privacidad" className="underline hover:text-slate-700" target="_blank">Privacidad</a> · <a href="/es/terminos" className="underline hover:text-slate-700" target="_blank">Términos</a>
                </span>
              </label>
              {showErrors && !data.tcpa_consent && <p className="text-xs text-amber-600 mt-1 px-1">Debes aceptar para continuar</p>}

              {submitErr && <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2 mt-3">{submitErr}</p>}
            </>
          )}

          {/* ───── Step 5: Optional Extras ───── */}
          {!success && step === 5 && (
            <>
              {/* Choice screen */}
              {optionalChoice === null && (
                <>
                  <h2 className="text-xl font-bold text-slate-800 mb-1">¿Quieres adelantar tu cotización?</h2>
                  <p className="text-slate-500 text-sm mb-6">Es opcional. Con documentos o datos extra puedo darte un precio más preciso.</p>
                  <div className="space-y-3">
                    <button type="button" onClick={() => setOptionalChoice('upload')}
                      className="w-full text-left p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-blue-100">
                          <Camera weight="duotone" className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-slate-800">Tomar foto o subir documentos</p>
                          <p className="text-xs mt-1 text-slate-500 leading-relaxed">Licencia de conducir, registro/título con VIN, o póliza actual. Hasta 4 archivos.</p>
                        </div>
                      </div>
                    </button>

                    {optFields.length > 0 && (
                      <button type="button" onClick={() => setOptionalChoice('manual')}
                        className="w-full text-left p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-violet-100">
                            <PencilSimple weight="duotone" className="w-5 h-5 text-violet-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-slate-800">Escribir los datos</p>
                            <p className="text-xs mt-1 text-slate-500 leading-relaxed">Dirección completa{data.tipo_seguro && ['Auto', 'AutoComercial', 'Paquete'].includes(data.tipo_seguro) ? ', VIN y datos del vehículo' : ''} y más.</p>
                          </div>
                        </div>
                      </button>
                    )}

                    <button type="button" onClick={() => submit()}
                      className="w-full text-left p-5 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm transition-all">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-slate-100">
                          <Check weight="bold" className="w-5 h-5 text-slate-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-sm text-slate-800">Omitir por ahora</p>
                          <p className="text-xs mt-1 text-slate-500 leading-relaxed">Enviar mi solicitud con la información básica. Puedo compartir documentos después.</p>
                        </div>
                      </div>
                    </button>
                  </div>

                  <div className="mt-6 p-3 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      <strong>Tu información es privada.</strong> Solo la ve María Fernanda en su panel. No se comparte ni se vende. Nunca pedimos Seguro Social ni datos bancarios.
                    </p>
                  </div>
                </>
              )}

              {/* Upload sub-view */}
              {optionalChoice === 'upload' && (
                <>
                  <h2 className="text-xl font-bold text-slate-800 mb-1">Sube tus documentos</h2>
                  <p className="text-slate-500 text-sm mb-4">Puedes tomar foto desde tu celular o subir un archivo. Máx. 4 archivos, 5 MB c/u.</p>

                  {/* What to upload guide */}
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-5">
                    <p className="text-xs font-semibold text-blue-800 mb-2">¿Qué puedo subir?</p>
                    <ul className="space-y-1.5 text-xs text-blue-700">
                      <li className="flex items-start gap-2"><span className="shrink-0">📄</span> Licencia de conducir (frente y reverso)</li>
                      <li className="flex items-start gap-2"><span className="shrink-0">🚗</span> Registro o título del vehículo (donde aparece el VIN)</li>
                      <li className="flex items-start gap-2"><span className="shrink-0">📋</span> Declaración de tu póliza actual (si tienes)</li>
                    </ul>
                  </div>

                  <input ref={fileInputRef} type="file" accept="image/*,application/pdf" multiple capture="environment" onChange={handleFileSelect} className="hidden" />

                  {uploadedFiles.length < 4 && (
                    <button type="button" onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-slate-400 hover:bg-slate-50 transition-all mb-4 active:scale-[0.98]">
                      <Camera weight="duotone" className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                      <p className="text-sm font-medium text-slate-600">Tomar foto o seleccionar archivo</p>
                      <p className="text-xs text-slate-400 mt-1">JPG, PNG o PDF</p>
                      <p className="text-xs text-slate-400">{uploadedFiles.length}/4 archivos</p>
                    </button>
                  )}

                  {uploadedFiles.length > 0 && (
                    <div className="space-y-2 mb-4">
                      {uploadedFiles.map((f, i) => (
                        <div key={i} className="flex items-center gap-3 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                          <FileText weight="duotone" className="w-5 h-5 text-emerald-600 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-slate-700 truncate">{f.name}</p>
                            <p className="text-xs text-slate-400">{(f.size / 1024).toFixed(0)} KB</p>
                          </div>
                          <button type="button" onClick={() => removeFile(i)} className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-red-50 hover:border-red-200 flex items-center justify-center transition-colors">
                            <Trash weight="bold" className="w-3.5 h-3.5 text-slate-400 hover:text-red-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {uploadErr && <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-3">{uploadErr}</p>}

                  <div className="p-3 bg-slate-50 rounded-xl">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      <strong>Tu información es privada.</strong> Solo la ve María Fernanda en su panel. No se comparte ni se vende. Nunca pedimos Seguro Social ni datos bancarios.
                    </p>
                  </div>
                  {submitErr && <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2 mt-3">{submitErr}</p>}
                </>
              )}

              {/* Manual entry sub-view */}
              {optionalChoice === 'manual' && (
                <>
                  <h2 className="text-xl font-bold text-slate-800 mb-1">Datos adicionales</h2>
                  <p className="text-slate-500 text-sm mb-6">Todo es opcional. Mientras más datos, más precisa tu cotización.</p>
                  <div className="space-y-6">
                    {optFields.map(field => (
                      <div key={field.key}>
                        <label className="block text-sm font-semibold text-slate-700 mb-2.5">
                          {field.label} <span className="text-slate-400 font-normal">(opcional)</span>
                        </label>
                        {field.type === 'vin' && <VinField value={data.detalles[field.key] ?? ''} decoded={vinDecoded} onChange={v => setDetail(field.key, v)} onDecoded={setVinDecoded} />}
                        {field.type === 'date' && (() => {
                          const dateVal = data.detalles[field.key] ?? '';
                          const age = dateVal ? calcAge(dateVal) : null;
                          const valid = dateVal ? isValidDate(dateVal) : false;
                          return (
                            <div>
                              <div className="relative">
                                <Calendar weight="duotone" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                                <input type="date" value={dateVal}
                                  onChange={e => setDetail(field.key, e.target.value)}
                                  max={new Date(new Date().setFullYear(new Date().getFullYear() - 16)).toISOString().split('T')[0]}
                                  min="1920-01-01"
                                  className={`w-full pl-11 py-3.5 border-2 rounded-2xl text-sm focus:outline-none focus:border-slate-700 transition-colors ${
                                    valid ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200'
                                  }`}
                                />
                              </div>
                              {valid && age !== null && <p className="text-xs text-emerald-600 mt-1 px-1 font-medium">✓ {age} años</p>}
                            </div>
                          );
                        })()}
                        {field.type === 'chips' && (
                          <div className="space-y-2">{field.options.map(o => <Chip key={o} label={o} selected={data.detalles[field.key] === o} onClick={() => setDetail(field.key, o)} />)}</div>
                        )}
                        {field.type === 'address' && <AddressField value={data.detalles[field.key] ?? ''} onChange={v => setDetail(field.key, v)} />}
                      </div>
                    ))}
                    {optFields.length === 0 && (
                      <p className="text-sm text-slate-500 text-center py-4">No hay datos adicionales para este tipo de seguro.</p>
                    )}
                  </div>
                  {submitErr && <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2 mt-3">{submitErr}</p>}
                </>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        {!success && (
          <div className="px-6 py-4 border-t border-slate-100 shrink-0 bg-white rounded-b-3xl">
            {step < 4 ? (
              <button onClick={next}
                className={`w-full py-3.5 font-semibold text-sm rounded-2xl transition-all active:scale-95 bg-slate-800 hover:bg-slate-700 text-white ${
                  shaking ? 'animate-shake' : ''
                }`}>
                {step === 0 ? `Cotizar ${data.tipo_seguro ? TIPO_LABEL[data.tipo_seguro as InsType] : 'mi seguro'} →`
                  : step === 3 ? 'Casi listo →' : 'Continuar →'}
              </button>
            ) : step === 4 ? (
              <button onClick={next}
                className={`w-full py-3.5 font-semibold text-sm rounded-2xl transition-all active:scale-95 bg-slate-800 hover:bg-slate-700 text-white ${
                  shaking ? 'animate-shake' : ''
                }`}>
                Continuar →
              </button>
            ) : step === 5 && optionalChoice !== null ? (
              <button onClick={submit} disabled={submitting}
                className={`w-full py-3.5 font-semibold text-sm rounded-2xl transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white`}>
                {submitting ? (
                  <><CircleNotch weight="bold" className="w-4 h-4 animate-spin" /> {uploadingFiles ? 'Subiendo documentos…' : 'Enviando…'}</>
                ) : (
                  'Enviar mi solicitud →'
                )}
              </button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
