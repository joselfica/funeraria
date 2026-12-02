import { Head, Link, router } from '@inertiajs/react';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    CheckCircle2,
    ArrowRight,
    ChevronRight,
    ChevronDown,
    Menu,
    X,
    MessageCircle,
    FileText,
    Flame,
    Crown,
    Eye,
    ShieldCheck,
    ExternalLink,
    Search,
    HeartHandshake,
    Award,
    Building2,
    Calendar,
    Cross,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

function CandleIcon({ lit = false, className = '' }: { lit?: boolean; className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {/* Cuerpo de la vela */}
            <rect x="8" y="11.5" width="8" height="9.5" rx="1.5" />
            {/* Pabilo */}
            <path d="M12 11.5V9.5" />
            {/* Llama (solo cuando está encendida) */}
            {lit && (
                <path
                    d="M12 2.5c1.7 1.9 2.6 3.1 2.6 4.4a2.6 2.6 0 0 1-5.2 0c0-1.3.9-2.5 2.6-4.4z"
                    fill="#F59E0B"
                    stroke="#D97706"
                    strokeWidth="1"
                    className="animate-pulse"
                />
            )}
        </svg>
    );
}

export interface CatalogItem {
    id: number;
    name: string;
    category: 'ataud' | 'urna';
    material: string;
    finish: string;
    description: string;
    image: string;
    tag?: string;
    specs: string[];
}

export interface ObituaryItem {
    id: number;
    fullName: string;
    birthDate: string;
    deathDate: string;
    age: number | null;
    wakeLocation: string;
    funeralInfo: string;
    epitaph: string;
    candlesCount: number;
}

interface WelcomeProps {
    catalogItems?: CatalogItem[];
    obituaries?: ObituaryItem[];
}

const DEFAULT_CATALOG: CatalogItem[] = [
    {
        id: 1,
        name: 'Modelo Catedral Roble',
        category: 'ataud',
        material: 'Madera de Roble Seleccionado',
        finish: 'Barniz satinado nogal oscuro con herrajes bronce',
        description:
            'Diseño clásico de líneas sobrias, interior acolchado en raso marfil y terminaciones artesanales de alta durabilidad.',
        image: 'https://s.alicdn.com/@sc04/kf/He978584d8b78479db753b364bc33b5b9G.png',
        tag: 'Más solicitado',
        specs: [
            'Interior tapizado en raso blanco/marfil',
            'Manillas metálicas reforzadas',
            'Compatible con cuota mortuoria AFP / IPS',
        ],
    },
    {
        id: 2,
        name: 'Modelo Araucanía Nativo',
        category: 'ataud',
        material: 'Madera Nativa de Raulí',
        finish: 'Acabado natural mate con veta visible',
        description:
            'Fabricación tradicional del sur de Chile, de estética cálida y respetuosa, ideal para ceremonias íntimas y familiares.',
        image: 'https://funerariaalarcon.cl/wp-content/uploads/2024/05/Urna-Italiana-de-Rauli-2.390.000-scaled.jpeg',
        tag: 'Tradición Regional',
        specs: [
            'Madera noble certificada de La Araucanía',
            'Sellado interior hermético',
            'Incluye placa identificatoria grabada',
        ],
    },
    {
        id: 3,
        name: 'Modelo Cerezo Premium',
        category: 'ataud',
        material: 'Cerezo',
        finish: 'Laca brillante profunda con detalles dorados',
        description:
            'Nuestra línea superior de máxima solemnidad, con doble tapa abatible y tapicería capitoné confeccionada a mano.',
        image: 'https://image.made-in-china.com/365f3j00fshbEzwMYUri/Caja-s-lida-de-ata-d-de-madera-de-cerezo-de-calidad-superior-para-hogares-funerarios-Suministro.webp',
        tag: 'Línea Superior',
        specs: [
            'Doble tapa de exhibición',
            'Tapicería capitoné de terciopelo suave',
            'Herrajes continuos de bronce envejecido',
        ],
    },
    {
        id: 4,
        name: 'Urna Cineraria Mármol Blanco',
        category: 'urna',
        material: 'Mármol Natural Pulido',
        finish: 'Veta gris suave con cierre roscado seguro',
        description:
            'Pieza sobria y atemporal diseñada para columbario, nicho o resguardo familiar en el hogar.',
        image: 'https://funerariasporsiempre.com/wp-content/uploads/2022/12/urna-crema-con-grabado.jpg',
        tag: 'Cremación',
        specs: [
            'Capacidad estándar adulto (3.5 litros)',
            'Tapa superior con sello de seguridad',
            'Base con fieltro protector',
        ],
    },
    {
        id: 5,
        name: 'Urna Cineraria Cedro Noble',
        category: 'urna',
        material: 'Madera de Cedro Rojo',
        finish: 'Ebanistería fina satinada',
        description:
            'Cofre cinerario de madera cálida con ensambles invisibles y espacio frontal para placa conmemorativa.',
        image: 'https://i.etsystatic.com/31432200/r/il/235d57/3591855974/il_570xN.3591855974_7mbf.jpg',
        specs: [
            'Apertura inferior asegurada con tornillos',
            'Placa metálica personalizada incluida',
            'Apta para sepultación o columbario',
        ],
    },
    {
        id: 6,
        name: 'Urna Porcelana',
        category: 'urna',
        material: 'Porcelana',
        finish: 'Textura orgánica arena',
        description:
            'Pensada para ceremonias ecológicas en tierra o agua, reintegrándose naturalmente al entorno sin dejar residuos.',
        image: 'https://http2.mlstatic.com/D_NQ_NP_994565-MLA110129227684_042026-O-urna-recipiente-cenizas-anfora-para-humanos-bronce-esmaltado.webp',
        tag: 'Ecológica',
        specs: [
            '100% biodegradable y libre de químicos',
            'Apta para plantación conmemorativa',
            'Incluye bolsa interior hidrosoluble',
        ],
    },
];

export default function Welcome({
    catalogItems = DEFAULT_CATALOG,
    obituaries = [],
}: WelcomeProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeBranch, setActiveBranch] = useState(0);
    const [selectedCategory, setSelectedCategory] = useState<'todos' | 'ataud' | 'urna'>('todos');
    const [catalogSearch, setCatalogSearch] = useState('');
    const [selectedProduct, setSelectedProduct] = useState<CatalogItem | null>(null);
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

    // Estado de Obituario (máximo 6 activos, mostrando 3 por defecto)
    const [showAllObituaries, setShowAllObituaries] = useState(false);
    const [litCandles, setLitCandles] = useState<Record<number, boolean>>({});
    const [candleCounts, setCandleCounts] = useState<Record<number, number>>(() => {
        const initial: Record<number, number> = {};
        obituaries.forEach((o) => {
            initial[o.id] = o.candlesCount;
        });
        return initial;
    });

    useEffect(() => {
        setCandleCounts((prev) => {
            const updated = { ...prev };
            obituaries.forEach((o) => {
                updated[o.id] = o.candlesCount;
            });
            return updated;
        });

        try {
            const saved = localStorage.getItem('cristorey_lit_candles');
            if (saved) {
                setLitCandles(JSON.parse(saved));
            }
        } catch {
            // Ignorar errores de almacenamiento
        }
    }, [obituaries]);

    const handleLightCandle = (obituaryId: number) => {
        if (litCandles[obituaryId]) return;

        // Actualización visual inmediata (Optimistic UI)
        const updatedLit = { ...litCandles, [obituaryId]: true };
        setLitCandles(updatedLit);
        setCandleCounts((prev) => ({
            ...prev,
            [obituaryId]: (prev[obituaryId] ?? 0) + 1,
        }));

        try {
            localStorage.setItem('cristorey_lit_candles', JSON.stringify(updatedLit));
        } catch {
            // Ignorar si localStorage no está disponible
        }

        // Persistencia en PostgreSQL vía Laravel Inertia
        router.post(
            `/obituarios/${obituaryId}/velita`,
            {},
            {
                preserveScroll: true,
                preserveState: true,
            },
        );
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setSelectedProduct(null);
                setIsMenuOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    const cappedObituaries = obituaries.slice(0, 6);
    const visibleObituaries = showAllObituaries ? cappedObituaries : cappedObituaries.slice(0, 3);

    const filteredCatalog = catalogItems.filter((item) => {
        const matchesCategory =
            selectedCategory === 'todos' ? true : item.category === selectedCategory;
        const term = catalogSearch.trim().toLowerCase();
        if (!term) return matchesCategory;

        return (
            matchesCategory &&
            (item.name.toLowerCase().includes(term) ||
                item.material.toLowerCase().includes(term) ||
                item.finish.toLowerCase().includes(term) ||
                (item.tag?.toLowerCase().includes(term) ?? false))
        );
    });

    const services = [
        {
            number: '01',
            title: 'Servicios Funerarios Integrales',
            description:
                'Coordinación completa de velatorios, traslados, capillas ardientes y ceremonias con absoluta solemnidad.',
            highlights: ['Capilla ardiente e iluminación', 'Libro de condolencias y tarjetería', 'Carroza panorámica y acompañamiento'],
            icon: Flame,
        },
        {
            number: '02',
            title: 'Gestión Legal y Previsional',
            description:
                'Tramitamos certificados médicos, inscripciones en Registro Civil, pases de sepultación y cuotas mortuorias.',
            highlights: ['Inscripción en Registro Civil', 'Autorización sanitaria Seremi', 'Cobro directo Cuota Mortuoria (15 UF)'],
            icon: FileText,
        },
        {
            number: '03',
            title: 'Asistencia Inmediata 24/7',
            description:
                'Equipo de guardia permanente en Temuco y toda La Araucanía. Acudimos a domicilio, hospital o clínica.',
            highlights: ['Respuesta inmediata día y noche', 'Traslados intercomunales y nacionales', 'Acompañamiento presencial permanente'],
            icon: Clock,
        },
    ];

    const servicePlans = [
        {
            badge: 'Cobertura Previsional',
            name: 'Plan Esencial Cuota Mortuoria',
            subtitle: 'Cubierto íntegramente con el beneficio legal AFP / IPS (15 UF) para afiliados y pensionados.',
            featured: false,
            features: [
                'Urna estándar en madera barnizada',
                'Capilla ardiente completa con cirios y cristo',
                'Tramitación en Registro Civil y pase de sepultación',
                'Traslado desde lugar de fallecimiento a velatorio y cementerio',
                'Asesoría directa sin desembolso adicional si aplica beneficio',
            ],
        },
        {
            badge: 'Más Elegido por Familias',
            name: 'Plan Tradicional Cristo Rey',
            subtitle: 'Equilibrio entre sobriedad, terminaciones en maderas nobles y acompañamiento ceremonial completo.',
            featured: true,
            features: [
                'Ataúd en madera noble (Roble o Raulí seleccionado)',
                'Capilla ardiente de lujo + arreglos florales naturales',
                'Libro de condolencias encuadernado y tarjetas',
                'Carroza fúnebre panorámica + vehículo familiar',
                'Gestión integral de trámites legales y seguros',
            ],
        },
        {
            badge: 'Ceremonia Superior',
            name: 'Plan Ceremonial & Cremación',
            subtitle: 'Diseñado para ceremonias de alta solemnidad o cremación con urna cineraria incluida.',
            featured: false,
            features: [
                'Ataúd línea superior (Cerezo) o gestión de cremación',
                'Urna cineraria de mármol o cedro noble',
                'Coordinación ceremonial según credo familiar',
                'Traslados regionales o interregionales coordinados',
                'Atención prioritaria y asesor dedicado las 24 horas',
            ],
        },
    ];

    const branches = [
        {
            name: 'Casa Matriz — Manuel Montt',
            address: 'Manuel Montt #1991, Temuco',
            phone: '+56 45 212 3456',
            rawPhone: '+56452123456',
            email: 'contacto@funerariacristorey.cl',
            badge: 'Atención 24 Horas',
            hours: 'Abierto las 24 horas, todos los días del año',
            features: 'Sala de exhibición · Guardia nocturna · Estacionamiento',
            mapUrl: 'https://www.google.com/maps/search/?api=1&query=Manuel+Montt+1991,+Temuco,+Chile',
            embedUrl:
                'https://maps.google.com/maps?q=Manuel+Montt+1991,+Temuco,+Chile&t=&z=16&ie=UTF8&iwloc=&output=embed',
        },
        {
            name: 'Sucursal — Blanco Encalada',
            address: 'Calle Blanco #456, Temuco',
            phone: '+56 45 265 4321',
            rawPhone: '+56452654321',
            email: 'sucursal2@funerariacristorey.cl',
            badge: 'Salas de Atención',
            hours: 'Lunes a Domingo: 08:30 – 21:00 hrs',
            features: 'Salas privadas de atención familiar · Catálogo presencial',
            mapUrl: 'https://www.google.com/maps/search/?api=1&query=Blanco+456,+Temuco,+Chile',
            embedUrl:
                'https://maps.google.com/maps?q=Blanco+456,+Temuco,+Chile&t=&z=16&ie=UTF8&iwloc=&output=embed',
        },
    ];

    const emergencySteps = [
        {
            step: '01',
            title: 'Contáctanos de inmediato',
            desc: 'Llámanos a cualquier hora del día o de la noche. Un asesor te guiará con calma desde el primer segundo.',
        },
        {
            step: '02',
            title: 'Certificado médico de defunción',
            desc: 'Si ocurrió en clínica u hospital, lo entrega el médico tratante. En domicilio, coordinamos la visita médica.',
        },
        {
            step: '03',
            title: 'Nos encargamos de todo el proceso',
            desc: 'Traslado, acondicionamiento, elección de ataúd o urna, instalación de velatorio y trámites en Registro Civil.',
        },
    ];

    const faqs = [
        {
            question: '¿Cómo funciona el pago con Cuota Mortuoria (AFP / IPS)?',
            answer: 'La Cuota Mortuoria es un beneficio previsional de hasta 15 UF destinado a cubrir gastos funerarios de afiliados o pensionados. Verificamos en línea el beneficio y lo descontamos directamente del valor del servicio.',
        },
        {
            question: '¿Realizan traslados desde hospitales o comunas fuera de Temuco?',
            answer: 'Sí. Contamos con vehículos habilitados y autorización sanitaria para efectuar traslados desde cualquier hospital, clínica o domicilio en Padre Las Casas, Vilcún, Lautaro, Nueva Imperial, Villarrica, Pucón y toda La Araucanía.',
        },
        {
            question: '¿Qué documentos necesita presentar la familia inicialmente?',
            answer: 'Solo la cédula de identidad del fallecido y la del familiar que autoriza el servicio. Nosotros gestionamos el certificado médico, la inscripción en el Registro Civil y el pase de sepultación.',
        },
        {
            question: '¿Puedo visitar las sucursales para ver los ataúdes y urnas en persona?',
            answer: 'Sí, tanto en Casa Matriz (Manuel Montt #1991) como en Sucursal Blanco (#456) disponemos de salas privadas y catálogo físico donde un asesor te orientará sin compromiso.',
        },
    ];

    const getWhatsAppUrl = (productName?: string) => {
        const text = productName
            ? `Hola Funeraria Cristo Rey, quisiera consultar disponibilidad y valores sobre: ${productName}.`
            : `Hola Funeraria Cristo Rey, necesito orientación y asistencia.`;
        return `https://wa.me/56912345678?text=${encodeURIComponent(text)}`;
    };

    return (
        <>
            <Head title="Funeraria Cristo Rey | Servicios Funerarios y Catálogo en Temuco">
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Great+Vibes&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <div
                className="min-h-screen bg-[#FAF8F5] text-neutral-800 selection:bg-[#9B111E] selection:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
                {/* ============ TOPBAR DE EMERGENCIA ============ */}
                <div className="bg-[#680912] text-white text-xs py-2 px-4 border-b border-white/10">
                    <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300"></span>
                            </span>
                            <span className="tracking-wide font-medium text-red-50">
                                Guardia funeraria activa 24/7 en Temuco y toda La Araucanía
                            </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-4 text-red-100">
                            <a href="tel:+56452123456" className="hover:text-white font-semibold transition-colors">
                                Urgencias 24 hrs: +56 45 212 3456
                            </a>
                            <span className="text-red-300/40">|</span>
                            <span>Manuel Montt #1991, Temuco</span>
                        </div>
                    </div>
                </div>

                {/* ============ NAVBAR ============ */}
                <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-40 border-b border-stone-200/90 shadow-xs">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-16 sm:h-18">
                            <Link href="/" className="flex items-center gap-3 group">
                                <div className="flex flex-col leading-none">
                                    <span className="text-[10px] font-extrabold italic tracking-[0.2em] text-[#9B111E] uppercase">
                                        FUNERARIA
                                    </span>
                                    <div className="flex items-center relative">
                                        <span
                                            className="text-3xl sm:text-4xl text-[#9B111E] pr-1 transition-transform duration-300 group-hover:scale-[1.02]"
                                            style={{ fontFamily: "'Great Vibes', cursive" }}
                                        >
                                            Cristo Rey
                                        </span>
                                        <Crown className="h-3.5 w-3.5 text-[#B48A3E] fill-[#B48A3E] -mt-4 -ml-1" />
                                    </div>
                                </div>
                            </Link>

                            {/* Menú Desktop */}
                            <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-neutral-600">
                                {[
                                    ...(cappedObituaries.length > 0
                                        ? [{ label: 'Obituario', href: '#obituario' }]
                                        : []),
                                    { label: 'Servicios', href: '#servicios' },
                                    { label: 'Catálogo', href: '#catalogo' },
                                    { label: 'Planes', href: '#planes' },
                                    { label: 'Guía y FAQ', href: '#guia' },
                                    { label: 'Sucursales', href: '#sucursales' },
                                ].map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="hover:text-[#9B111E] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#9B111E] hover:after:w-full after:transition-all"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>

                            {/* Botones Desktop */}
                            <div className="hidden md:flex items-center gap-2.5">
                                <Link href="/login">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-neutral-500 hover:text-[#9B111E] hover:bg-red-50/70 text-xs"
                                    >
                                        Acceso Sistema
                                    </Button>
                                </Link>
                                <a href="tel:+56452123456">
                                    <Button
                                        size="sm"
                                        className="bg-[#9B111E] hover:bg-[#7A0C17] text-white px-4 h-9 shadow-sm font-semibold"
                                    >
                                        <Phone className="h-3.5 w-3.5 mr-2" />
                                        Llamar 24/7
                                    </Button>
                                </a>
                            </div>

                            {/* Menú Móvil Toggle */}
                            <button
                                className="lg:hidden p-2 text-neutral-700 hover:text-[#9B111E] hover:bg-red-50 rounded-lg"
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                aria-label="Abrir menú"
                            >
                                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>

                    {/* Menú Móvil Desplegable */}
                    {isMenuOpen && (
                        <div className="lg:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-1.5 shadow-xl">
                            {[
                                ...(cappedObituaries.length > 0
                                    ? [{ label: 'Obituario', href: '#obituario' }]
                                    : []),
                                { label: 'Servicios Funerarios', href: '#servicios' },
                                { label: 'Catálogo de Ataúdes y Urnas', href: '#catalogo' },
                                { label: 'Planes y Cuota Mortuoria', href: '#planes' },
                                { label: 'Guía y Preguntas Frecuentes', href: '#guia' },
                                { label: 'Sucursales en Temuco', href: '#sucursales' },
                            ].map((item) => (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    className="block text-sm font-medium text-neutral-700 py-2 px-3 rounded-lg hover:bg-red-50 hover:text-[#9B111E]"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {item.label}
                                </a>
                            ))}
                            <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
                                <Link href="/login">
                                    <Button variant="outline" size="sm" className="w-full border-stone-300">
                                        Acceso Sistema Interno
                                    </Button>
                                </Link>
                                <a href="tel:+56452123456">
                                    <Button size="sm" className="w-full bg-[#9B111E] hover:bg-[#7A0C17] text-white">
                                        <Phone className="h-4 w-4 mr-2" /> Llamar Ahora (+56 45 212 3456)
                                    </Button>
                                </a>
                            </div>
                        </div>
                    )}
                </nav>

                {/* ============ HERO EDITORIAL COMPACTO ============ */}
                <section className="relative bg-neutral-950 text-white overflow-hidden">
                    <div className="absolute inset-0">
                        <img
                            src="https://s3.us-east-1.amazonaws.com/website-anf/header/_1600x900_crop_center-center_100_none/ANF-Heaven-Hope-of-Our-Souls-1600x900.jpg"
                            alt="Luz y serenidad"
                            className="w-full h-full object-cover opacity-30 scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/92 to-[#680912]/70"></div>
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                            <div className="lg:col-span-7 xl:col-span-8">
                                <div className="inline-flex items-center gap-2.5 text-amber-200/90 text-xs uppercase tracking-[0.24em] font-semibold mb-4">
                                    <span className="w-7 h-[1.5px] bg-[#B48A3E]"></span>
                                    Desde 1990 en La Araucanía
                                </div>

                                <h1
                                    className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] mb-4 text-white"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    Honramos la memoria con{' '}
                                    <span className="italic text-red-200 font-normal">
                                        serenidad, respeto y calidez humana.
                                    </span>
                                </h1>

                                <p className="text-sm sm:text-base text-neutral-300 mb-7 leading-relaxed max-w-2xl">
                                    Nos hacemos cargo de cada gestión legal, previsional y ceremonial para que tu
                                    familia pueda despedirse en paz.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-3">
                                    <a href="tel:+56452123456">
                                        <Button
                                            size="lg"
                                            className="w-full sm:w-auto bg-[#9B111E] hover:bg-[#7A0C17] text-white text-sm h-11 px-6 rounded-lg shadow-lg font-semibold"
                                        >
                                            <Phone className="h-4 w-4 mr-2" /> Solicitar Asistencia Inmediata
                                        </Button>
                                    </a>
                                    <a href="#catalogo">
                                        <Button
                                            size="lg"
                                            variant="outline"
                                            className="w-full sm:w-auto border-white/25 bg-white/5 text-white hover:bg-white hover:text-[#9B111E] text-sm h-11 px-6 rounded-lg transition-colors"
                                        >
                                            Explorar Catálogo
                                        </Button>
                                    </a>
                                </div>

                                <div className="mt-7 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-neutral-300">
                                    <span className="flex items-center gap-2">
                                        <ShieldCheck className="h-4 w-4 text-[#B48A3E]" /> Cobro directo Cuota Mortuoria AFP / IPS
                                    </span>
                                    <span className="flex items-center gap-2">
                                        <HeartHandshake className="h-4 w-4 text-[#B48A3E]" /> Convenios con instituciones y clubes
                                    </span>
                                </div>
                            </div>

                            {/* Tarjeta lateral de contacto rápido */}
                            <div className="lg:col-span-5 xl:col-span-4">
                                <div className="bg-white text-neutral-900 rounded-2xl p-6 shadow-2xl border-t-4 border-[#9B111E]">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[11px] uppercase tracking-[0.18em] text-[#9B111E] font-extrabold">
                                            Urgencias 24/7
                                        </span>
                                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                            Disponible ahora
                                        </span>
                                    </div>

                                    <h3
                                        className="text-2xl text-neutral-900 font-bold mb-3 leading-snug"
                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    >
                                        Atención inmediata en domicilio, clínica u hospital
                                    </h3>

                                    <div className="space-y-2 text-xs sm:text-sm text-neutral-600 border-y border-stone-100 py-3 mb-4">
                                        <div className="flex justify-between items-center">
                                            <span className="text-neutral-500">Teléfono guardia:</span>
                                            <a
                                                href="tel:+56452123456"
                                                className="text-[#9B111E] font-extrabold text-sm sm:text-base hover:underline"
                                            >
                                                +56 45 212 3456
                                            </a>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-neutral-500">Previsión:</span>
                                            <span className="text-neutral-800 font-semibold">AFP · IPS · Cajas · Seguros</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-neutral-500">Cobertura:</span>
                                            <span className="text-neutral-800 font-semibold">Temuco y toda la región</span>
                                        </div>
                                    </div>

                                    <a
                                        href={getWhatsAppUrl('Asistencia inmediata por fallecimiento')}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block"
                                    >
                                        <Button className="w-full bg-neutral-900 hover:bg-neutral-800 text-white h-10 text-xs font-bold uppercase tracking-wider">
                                            <MessageCircle className="h-4 w-4 mr-2 text-emerald-400" />
                                            Hablar con asesor por WhatsApp
                                        </Button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============ FRANJA DE CIFRAS ============ */}
                <div className="bg-white border-b border-stone-200/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-stone-200">
                            {[
                                { value: '+30 Años', label: 'De tradición familiar en Temuco' },
                                { value: '+10.000', label: 'Familias acompañadas con respeto' },
                                { value: '100%', label: 'Gestión de trámites incluida' },
                                { value: '24 / 7', label: 'Disponibilidad todos los días' },
                            ].map((stat, idx) => (
                                <div key={idx} className={`pt-3 md:pt-0 ${idx > 0 ? 'md:pl-6' : ''}`}>
                                    <p
                                        className="text-2xl md:text-3xl font-bold text-[#9B111E]"
                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                    >
                                        {stat.value}
                                    </p>
                                    <p className="text-xs text-neutral-600 mt-0.5">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ============ OBITUARIO Y CONDOLENCIAS ============ */}
                {cappedObituaries.length > 0 && (
                    <section id="obituario" className="py-14 md:py-16 bg-[#FAF8F5] border-b border-stone-200/80">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="mb-8 max-w-2xl mx-auto text-center">
                                <p className="text-[#9B111E] font-bold text-xs uppercase tracking-[0.22em] mb-1.5">
                                    Homenaje y Memoria
                                </p>
                                <h2
                                    className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    Obituario y Condolencias
                                </h2>
                                <p className="mt-3 text-neutral-600 text-sm leading-relaxed">
                                    Acompaña a las familias encendiendo una vela en su recuerdo y consulta los
                                    horarios de velatorio y ceremonia.
                                </p>
                            </div>

                            <div className="flex flex-wrap justify-center gap-6">
                                {visibleObituaries.map((person) => {
                                    const isLit = Boolean(litCandles[person.id]);
                                    const totalCandles = candleCounts[person.id] ?? person.candlesCount;

                                    return (
                                        <article
                                            key={person.id}
                                            className={`w-full md:w-[calc((100%-3rem)/3)] bg-white rounded-2xl border transition-all duration-300 flex flex-col justify-between overflow-hidden relative ${
                                                isLit
                                                    ? 'border-amber-300/90 shadow-md shadow-amber-900/5'
                                                    : 'border-stone-200/90 shadow-xs hover:border-stone-300'
                                            }`}
                                        >
                                            {/* Filete superior dorado/burdeo */}
                                            <div
                                                className={`h-1 w-full ${
                                                    isLit
                                                        ? 'bg-gradient-to-r from-[#9B111E] via-[#B48A3E] to-amber-400'
                                                        : 'bg-gradient-to-r from-[#9B111E] to-[#B48A3E]'
                                                }`}
                                            />

                                            <div className="p-6 flex-1 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex items-center justify-between text-[11px] text-neutral-500 mb-2.5">
                                                        <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[#9B111E] font-bold">
                                                            <Cross className="h-3 w-3 text-[#B48A3E]" /> En Memoria
                                                        </span>
                                                        <span className="flex items-center gap-1 font-medium text-neutral-500">
                                                            <Calendar className="h-3 w-3 text-neutral-400" />
                                                            {person.deathDate}
                                                            {person.age !== null && person.age > 0 && (
                                                                <span>· {person.age} años</span>
                                                            )}
                                                        </span>
                                                    </div>

                                                    <h3
                                                        className="text-2xl sm:text-[26px] font-bold text-neutral-900 leading-snug mb-3"
                                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                                    >
                                                        {person.fullName}
                                                    </h3>

                                                    <blockquote
                                                        className="text-[15px] italic text-neutral-600 border-l-2 border-[#B48A3E]/80 pl-3.5 py-0.5 mb-5 min-h-[2.75rem] flex items-center leading-relaxed"
                                                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                                    >
                                                        {person.epitaph}
                                                    </blockquote>
                                                </div>

                                                <div className="space-y-2 text-xs text-neutral-600 border-t border-stone-100 pt-3.5">
                                                    <div className="flex items-start gap-2.5">
                                                        <MapPin className="h-3.5 w-3.5 text-[#9B111E] shrink-0 mt-0.5" />
                                                        <span className="line-clamp-1 font-medium text-neutral-700">
                                                            {person.wakeLocation}
                                                        </span>
                                                    </div>
                                                    <div className="flex items-start gap-2.5">
                                                        <Clock className="h-3.5 w-3.5 text-[#9B111E] shrink-0 mt-0.5" />
                                                        <span className="line-clamp-1 text-neutral-600">
                                                            {person.funeralInfo}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Pie de homenaje simbólico */}
                                            <div
                                                className={`px-6 py-3.5 border-t flex items-center justify-between gap-3 ${
                                                    isLit
                                                        ? 'bg-amber-50/60 border-amber-200/70'
                                                        : 'bg-[#FAF8F5]/80 border-stone-200/70'
                                                }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                                                            isLit
                                                                ? 'bg-amber-100/90 border-amber-300 text-amber-600'
                                                                : 'bg-white border-stone-200 text-neutral-400'
                                                        }`}
                                                    >
                                                        <CandleIcon
                                                            lit={isLit}
                                                            className={`h-5 w-5 ${
                                                                isLit ? 'text-amber-700' : 'text-neutral-400'
                                                            }`}
                                                        />
                                                    </div>
                                                    <div>
                                                        <p className="text-xs font-bold text-neutral-900 leading-tight">
                                                            {totalCandles}{' '}
                                                            {totalCandles === 1 ? 'homenaje' : 'homenajes'}
                                                        </p>
                                                        <p className="text-[11px] text-neutral-500">
                                                            {isLit ? 'Vela en su memoria' : 'Acompañar en recuerdo'}
                                                        </p>
                                                    </div>
                                                </div>

                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    onClick={() => handleLightCandle(person.id)}
                                                    disabled={isLit}
                                                    className={`h-8 px-3.5 rounded-full text-xs font-semibold transition-all ${
                                                        isLit
                                                            ? 'bg-amber-500/15 text-amber-900 border border-amber-300 hover:bg-amber-500/15 cursor-default shadow-none disabled:opacity-100'
                                                            : 'bg-[#9B111E] hover:bg-[#7A0C17] text-white shadow-xs'
                                                    }`}
                                                >
                                                    <CandleIcon
                                                        lit={isLit}
                                                        className={`h-4 w-4 mr-1.5 ${
                                                            isLit ? 'text-amber-700' : 'text-amber-100'
                                                        }`}
                                                    />
                                                    {isLit ? 'Vela encendida' : 'Encender vela'}
                                                </Button>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>

                            {cappedObituaries.length > 3 && (
                                <div className="mt-6 text-center">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setShowAllObituaries(!showAllObituaries)}
                                        className="border-stone-300 text-neutral-700 hover:border-[#9B111E] hover:text-[#9B111E] text-xs font-semibold rounded-full px-5"
                                    >
                                        {showAllObituaries
                                            ? 'Mostrar menos'
                                            : `Ver otros ${cappedObituaries.length - 3} obituarios vigentes`}
                                    </Button>
                                </div>
                            )}
                        </div>
                    </section>
                )}

                {/* ============ SERVICIOS ============ */}
                <section id="servicios" className="py-14 md:py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
                            <div className="max-w-2xl">
                                <p className="text-[#9B111E] font-bold text-xs uppercase tracking-[0.22em] mb-1.5">
                                    Nuestros Servicios
                                </p>
                                <h2
                                    className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    Acompañamiento integral, transparente y sin sobresaltos
                                </h2>
                            </div>
                            <p className="text-neutral-600 max-w-md text-xs sm:text-sm">
                                Adaptamos nuestros planes y ceremonias a los deseos, creencias y presupuesto de cada
                                familia.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {services.map((service, index) => (
                                <div
                                    key={index}
                                    className="group bg-[#FAF8F5] rounded-2xl p-6 border border-stone-200/90 hover:border-[#9B111E] transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <span
                                                className="text-3xl font-light text-stone-300 group-hover:text-[#9B111E] transition-colors"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                            >
                                                {service.number}
                                            </span>
                                            <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-[#9B111E] group-hover:bg-[#9B111E] group-hover:text-white transition-colors">
                                                <service.icon className="h-4 w-4" />
                                            </div>
                                        </div>
                                        <h3
                                            className="text-xl font-bold text-neutral-900 mb-2"
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        >
                                            {service.title}
                                        </h3>
                                        <p className="text-neutral-600 leading-relaxed text-xs sm:text-sm mb-4">
                                            {service.description}
                                        </p>
                                        <ul className="space-y-1.5 border-t border-stone-200/70 pt-3">
                                            {service.highlights.map((hl, i) => (
                                                <li key={i} className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#B48A3E]"></span>
                                                    {hl}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-5 pt-3 border-t border-stone-200/70">
                                        <a
                                            href={getWhatsAppUrl(service.title)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#9B111E] group-hover:translate-x-1 transition-transform"
                                        >
                                            Consultar detalles <ChevronRight className="h-3.5 w-3.5 ml-1" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============ CATÁLOGO DE ATAÚDES Y URNAS ============ */}
                <section id="catalogo" className="py-14 md:py-16 bg-[#FAF8F5] border-y border-stone-200/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-4">
                            <div className="max-w-2xl">
                                <p className="text-[#9B111E] font-bold text-xs uppercase tracking-[0.22em] mb-1.5">
                                    Catálogo Referencial
                                </p>
                                <h2
                                    className="text-3xl md:text-4xl font-semibold text-neutral-900 leading-tight"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    Ataúdes y Urnas Cinerarias
                                </h2>
                                <p className="text-neutral-600 text-xs sm:text-sm mt-1.5">
                                    Selección de maderas nobles y urnas financiables con cuota mortuoria o convenios.
                                </p>
                            </div>

                            {/* Buscador + Filtros */}
                            <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-neutral-400" />
                                    <input
                                        type="text"
                                        value={catalogSearch}
                                        onChange={(e) => setCatalogSearch(e.target.value)}
                                        placeholder="Buscar madera o modelo..."
                                        className="w-full sm:w-52 h-9 pl-8 pr-3 text-xs rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-[#9B111E] transition-colors"
                                    />
                                </div>

                                <div className="inline-flex bg-white p-1 rounded-xl border border-stone-200">
                                    {[
                                        { id: 'todos', label: 'Todos' },
                                        { id: 'ataud', label: 'Ataúdes' },
                                        { id: 'urna', label: 'Urnas' },
                                    ].map((tab) => (
                                        <button
                                            key={tab.id}
                                            onClick={() => setSelectedCategory(tab.id as 'todos' | 'ataud' | 'urna')}
                                            className={`px-3.5 py-1 rounded-lg text-xs font-bold transition-all ${
                                                selectedCategory === tab.id
                                                    ? 'bg-[#9B111E] text-white shadow-xs'
                                                    : 'text-neutral-600 hover:text-neutral-900'
                                            }`}
                                        >
                                            {tab.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {filteredCatalog.length === 0 ? (
                            <div className="text-center py-10 bg-white rounded-2xl border border-stone-200">
                                <p className="text-sm text-neutral-600 font-medium">
                                    No encontramos modelos que coincidan con “{catalogSearch}”.
                                </p>
                                <button
                                    onClick={() => {
                                        setCatalogSearch('');
                                        setSelectedCategory('todos');
                                    }}
                                    className="mt-2 text-xs font-bold uppercase tracking-wider text-[#9B111E] hover:underline"
                                >
                                    Restablecer filtros
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredCatalog.map((item) => (
                                    <div
                                        key={item.id}
                                        className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-[#9B111E]/70 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
                                    >
                                        <div
                                            onClick={() => setSelectedProduct(item)}
                                            className="relative h-48 bg-stone-100 overflow-hidden cursor-pointer"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

                                            <div className="absolute top-3 left-3 flex items-center gap-1.5">
                                                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/95 text-neutral-900">
                                                    {item.category === 'ataud' ? 'Ataúd' : 'Urna'}
                                                </span>
                                                {item.tag && (
                                                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#9B111E] text-white">
                                                        {item.tag}
                                                    </span>
                                                )}
                                            </div>

                                            <p className="absolute bottom-2.5 left-3.5 right-3.5 text-xs text-white/95 font-medium truncate">
                                                {item.material}
                                            </p>
                                        </div>

                                        <div className="p-5 flex-1 flex flex-col justify-between">
                                            <div>
                                                <h3
                                                    className="text-xl font-bold text-neutral-900 mb-1 group-hover:text-[#9B111E] transition-colors"
                                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                                >
                                                    {item.name}
                                                </h3>
                                                <p className="text-xs text-[#9B111E] font-semibold mb-2">
                                                    {item.finish}
                                                </p>
                                                <p className="text-xs text-neutral-600 leading-relaxed line-clamp-2 mb-4">
                                                    {item.description}
                                                </p>
                                            </div>

                                            <div className="pt-3 border-t border-stone-100 flex items-center gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() => setSelectedProduct(item)}
                                                    className="flex-1 border-stone-300 text-neutral-700 hover:border-[#9B111E] hover:text-[#9B111E] text-xs font-semibold h-9"
                                                >
                                                    <Eye className="h-3.5 w-3.5 mr-1.5" /> Ver ficha
                                                </Button>
                                                <a
                                                    href={getWhatsAppUrl(item.name)}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1"
                                                >
                                                    <Button
                                                        size="sm"
                                                        className="w-full bg-[#9B111E] hover:bg-[#7A0C17] text-white text-xs font-semibold h-9"
                                                    >
                                                        <MessageCircle className="h-3.5 w-3.5 mr-1.5" /> Consultar
                                                    </Button>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                {/* ============ PLANES Y COBERTURA PREVISIONAL ============ */}
                <section id="planes" className="py-14 md:py-16 bg-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center max-w-2xl mx-auto mb-10">
                            <p className="text-[#9B111E] font-bold text-xs uppercase tracking-[0.22em] mb-1.5">
                                Modalidades de Servicio
                            </p>
                            <h2
                                className="text-3xl md:text-4xl font-semibold text-neutral-900 mb-2"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                Planes adaptados a cada familia
                            </h2>
                            <p className="text-neutral-600 text-xs sm:text-sm">
                                Todos nuestros servicios admiten pago con cuota mortuoria (AFP/IPS), convenios
                                institucionales o facilidades directas.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                            {servicePlans.map((plan, idx) => (
                                <div
                                    key={idx}
                                    className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${
                                        plan.featured
                                            ? 'bg-neutral-950 text-white shadow-xl ring-2 ring-[#9B111E]'
                                            : 'bg-[#FAF8F5] text-neutral-900 border border-stone-200 shadow-xs'
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <span
                                                className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                                                    plan.featured
                                                        ? 'bg-[#9B111E] text-white'
                                                        : 'bg-red-50 text-[#9B111E]'
                                                }`}
                                            >
                                                {plan.badge}
                                            </span>
                                            {plan.featured && <Award className="h-4 w-4 text-[#B48A3E]" />}
                                        </div>

                                        <h3
                                            className={`text-2xl font-bold mb-1.5 ${
                                                plan.featured ? 'text-white' : 'text-neutral-900'
                                            }`}
                                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                        >
                                            {plan.name}
                                        </h3>

                                        <p
                                            className={`text-xs leading-relaxed pb-4 mb-4 border-b ${
                                                plan.featured
                                                    ? 'text-neutral-300 border-neutral-800'
                                                    : 'text-neutral-600 border-stone-200/80'
                                            }`}
                                        >
                                            {plan.subtitle}
                                        </p>

                                        <ul className="space-y-2.5 mb-6">
                                            {plan.features.map((feat, i) => (
                                                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                                                    <CheckCircle2
                                                        className={`h-4 w-4 shrink-0 mt-0.5 ${
                                                            plan.featured ? 'text-[#B48A3E]' : 'text-[#9B111E]'
                                                        }`}
                                                    />
                                                    <span className={plan.featured ? 'text-neutral-200' : 'text-neutral-700'}>
                                                        {feat}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <a
                                        href={getWhatsAppUrl(`Cotización ${plan.name}`)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block"
                                    >
                                        <Button
                                            className={`w-full h-10 font-semibold text-xs uppercase tracking-wider ${
                                                plan.featured
                                                    ? 'bg-[#9B111E] hover:bg-[#7A0C17] text-white'
                                                    : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                                            }`}
                                        >
                                            Cotizar este plan <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                                        </Button>
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============ GUÍA DE EMERGENCIA + PREGUNTAS FRECUENTES (BLOQUE UNIFICADO) ============ */}
                <section id="guia" className="py-14 md:py-16 bg-neutral-950 text-white">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                            {/* Columna izquierda: 3 pasos */}
                            <div className="lg:col-span-5">
                                <p className="text-[#B48A3E] font-bold text-xs uppercase tracking-[0.22em] mb-1.5">
                                    Orientación 24/7
                                </p>
                                <h2
                                    className="text-3xl md:text-4xl font-semibold text-white mb-3 leading-tight"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    ¿Qué hacer cuando fallece un ser querido?
                                </h2>
                                <p className="text-neutral-400 text-xs sm:text-sm mb-6">
                                    Sigue estos tres pasos y nuestro equipo tomará el control de cada gestión:
                                </p>

                                <div className="space-y-3.5">
                                    {emergencySteps.map((item) => (
                                        <div
                                            key={item.step}
                                            className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4 flex gap-3.5"
                                        >
                                            <span
                                                className="text-2xl font-bold text-[#B48A3E] shrink-0 leading-none mt-0.5"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                            >
                                                {item.step}
                                            </span>
                                            <div>
                                                <h3 className="text-sm font-semibold text-white mb-1">{item.title}</h3>
                                                <p className="text-neutral-400 text-xs leading-relaxed">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Columna derecha: Preguntas Frecuentes */}
                            <div className="lg:col-span-7">
                                <p className="text-[#B48A3E] font-bold text-xs uppercase tracking-[0.22em] mb-1.5">
                                    Resolvemos tus dudas
                                </p>
                                <h2
                                    className="text-3xl md:text-4xl font-semibold text-white mb-3 leading-tight"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    Preguntas Frecuentes
                                </h2>
                                <p className="text-neutral-400 text-xs sm:text-sm mb-6">
                                    Información clara sobre beneficios previsionales, traslados y documentación.
                                </p>

                                <div className="space-y-2.5">
                                    {faqs.map((faq, idx) => {
                                        const isOpen = openFaqIndex === idx;
                                        return (
                                            <div
                                                key={idx}
                                                className="bg-neutral-900/90 rounded-xl border border-neutral-800 overflow-hidden"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                                                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 hover:bg-neutral-800/60 transition-colors"
                                                >
                                                    <span className="font-semibold text-white text-xs sm:text-sm">
                                                        {faq.question}
                                                    </span>
                                                    <ChevronDown
                                                        className={`h-4 w-4 text-[#B48A3E] shrink-0 transition-transform duration-200 ${
                                                            isOpen ? 'rotate-180' : ''
                                                        }`}
                                                    />
                                                </button>
                                                {isOpen && (
                                                    <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-neutral-300 leading-relaxed border-t border-neutral-800">
                                                        {faq.answer}
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ============ SUCURSALES CON GOOGLE MAPS EMBEBIDO ============ */}
                <section id="sucursales" className="py-14 md:py-16 bg-white border-t border-stone-200/80">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                            <div>
                                <p className="text-[#9B111E] font-bold text-xs uppercase tracking-[0.22em] mb-1.5">
                                    Ubicaciones en Temuco
                                </p>
                                <h2
                                    className="text-3xl md:text-4xl font-semibold text-neutral-900"
                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                >
                                    Nuestras Sucursales
                                </h2>
                            </div>
                            <p className="text-neutral-600 text-xs sm:text-sm max-w-md">
                                Visítanos en nuestras dos direcciones en Temuco o solicita atención a domicilio las 24
                                horas.
                            </p>
                        </div>

                        {/* Selector móvil de sucursal */}
                        <div className="flex gap-2.5 mb-6 md:hidden">
                            {branches.map((b, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveBranch(idx)}
                                    className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                        activeBranch === idx
                                            ? 'bg-[#9B111E] text-white'
                                            : 'bg-[#FAF8F5] text-neutral-600 border border-stone-200'
                                    }`}
                                >
                                    {idx === 0 ? 'Casa Matriz' : 'Sucursal Blanco'}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {branches.map((branch, index) => (
                                <div
                                    key={index}
                                    className={`${
                                        activeBranch !== index ? 'hidden md:flex' : 'flex'
                                    } flex-col justify-between bg-[#FAF8F5] rounded-2xl overflow-hidden border border-stone-200 shadow-xs`}
                                >
                                    <div className="p-6">
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-stone-200/80">
                                            <div>
                                                <span className="text-[11px] uppercase tracking-widest text-[#9B111E] font-bold">
                                                    {branch.badge}
                                                </span>
                                                <h3
                                                    className="text-xl font-bold text-neutral-900 mt-0.5"
                                                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                                >
                                                    {branch.name}
                                                </h3>
                                            </div>
                                            <a
                                                href={branch.mapUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-xs font-bold text-[#9B111E] bg-white hover:bg-red-50 flex items-center gap-1 border border-red-200 px-3 py-1.5 rounded-lg transition-colors"
                                            >
                                                <ExternalLink className="h-3.5 w-3.5" /> Abrir Maps
                                            </a>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-600">
                                            <div className="flex items-start gap-2.5">
                                                <MapPin className="h-4 w-4 text-[#9B111E] shrink-0 mt-0.5" />
                                                <div>
                                                    <p className="font-semibold text-neutral-900">{branch.address}</p>
                                                    <p className="text-[11px] text-neutral-500">{branch.hours}</p>
                                                </div>
                                            </div>
                                            <div className="space-y-1.5">
                                                <div className="flex items-center gap-2">
                                                    <Phone className="h-4 w-4 text-[#9B111E] shrink-0" />
                                                    <a
                                                        href={`tel:${branch.rawPhone}`}
                                                        className="hover:text-[#9B111E] font-bold text-neutral-900"
                                                    >
                                                        {branch.phone}
                                                    </a>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Mail className="h-4 w-4 text-[#9B111E] shrink-0" />
                                                    <a
                                                        href={`mailto:${branch.email}`}
                                                        className="hover:text-[#9B111E] truncate"
                                                    >
                                                        {branch.email}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-stone-200/60 text-[11px] text-neutral-500">
                                            <Building2 className="h-3.5 w-3.5 text-[#B48A3E] shrink-0" />
                                            <span>{branch.features}</span>
                                        </div>
                                    </div>

                                    <div className="w-full h-48 bg-stone-200 border-t border-stone-200">
                                        <iframe
                                            title={`Mapa ${branch.name}`}
                                            src={branch.embedUrl}
                                            className="w-full h-full border-0"
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            allowFullScreen
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ============ CTA FINAL COMPACTO ============ */}
                <section id="contacto" className="py-12 md:py-14 bg-[#9B111E] text-white">
                    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                        <div>
                            <p className="text-amber-200 text-[11px] uppercase tracking-[0.24em] font-bold mb-1">
                                Estamos contigo las 24 horas
                            </p>
                            <h2
                                className="text-3xl md:text-4xl font-semibold"
                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                            >
                                ¿Necesitas orientación o asistencia ahora mismo?
                            </h2>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
                            <a href="tel:+56452123456">
                                <Button className="w-full sm:w-auto bg-white hover:bg-stone-100 text-[#9B111E] font-bold text-xs h-11 px-6 shadow-md">
                                    <Phone className="h-4 w-4 mr-2" /> +56 45 212 3456
                                </Button>
                            </a>
                            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                                <Button
                                    variant="outline"
                                    className="w-full sm:w-auto border-white/40 text-white hover:bg-white/10 text-xs h-11 px-6"
                                >
                                    <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp 24/7
                                </Button>
                            </a>
                        </div>
                    </div>
                </section>

                {/* ============ FOOTER COMPACTO ============ */}
                <footer className="bg-neutral-950 text-neutral-400 py-10 border-t border-neutral-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-neutral-800/80">
                            <div>
                                <div className="flex flex-col leading-none mb-2">
                                    <span className="text-[10px] font-extrabold italic tracking-[0.18em] text-red-400 uppercase">
                                        FUNERARIA
                                    </span>
                                    <div className="flex items-center">
                                        <span
                                            className="text-3xl text-white pr-1"
                                            style={{ fontFamily: "'Great Vibes', cursive" }}
                                        >
                                            Cristo Rey
                                        </span>
                                        <Crown className="h-3.5 w-3.5 text-[#B48A3E] fill-[#B48A3E] -mt-3.5 -ml-1" />
                                    </div>
                                </div>
                                <p className="text-xs text-neutral-400">
                                    Más de 30 años brindando servicios funerarios dignos y humanos en Temuco y La
                                    Araucanía.
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
                                {cappedObituaries.length > 0 && (
                                    <a href="#obituario" className="hover:text-white transition-colors">
                                        Obituario
                                    </a>
                                )}
                                <a href="#servicios" className="hover:text-white transition-colors">
                                    Servicios
                                </a>
                                <a href="#catalogo" className="hover:text-white transition-colors">
                                    Catálogo
                                </a>
                                <a href="#planes" className="hover:text-white transition-colors">
                                    Planes
                                </a>
                                <a href="#guia" className="hover:text-white transition-colors">
                                    Guía y FAQ
                                </a>
                                <a href="#sucursales" className="hover:text-white transition-colors">
                                    Sucursales
                                </a>
                                <Link href="/login" className="hover:text-white transition-colors">
                                    Acceso Sistema
                                </Link>
                            </div>
                        </div>

                        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-neutral-500">
                            <p>© {new Date().getFullYear()} Funeraria Cristo Rey · Manuel Montt #1991, Temuco.</p>
                            <p>Atención permanente las 24 horas del día.</p>
                        </div>
                    </div>
                </footer>

                {/* ============ MODAL FICHA TÉCNICA DE PRODUCTO ============ */}
                {selectedProduct && (
                    <div
                        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
                        onClick={() => setSelectedProduct(null)}
                    >
                        <div
                            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2">
                                <div className="h-60 md:h-auto bg-stone-100 relative">
                                    <img
                                        src={selectedProduct.image}
                                        alt={selectedProduct.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase bg-white text-neutral-900 shadow-sm">
                                        {selectedProduct.category === 'ataud' ? 'Ataúd' : 'Urna'}
                                    </span>
                                </div>

                                <div className="p-6 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start gap-2 mb-1.5">
                                            <h3
                                                className="text-2xl font-bold text-neutral-900 leading-tight"
                                                style={{ fontFamily: "'Cormorant Garamond', serif" }}
                                            >
                                                {selectedProduct.name}
                                            </h3>
                                            <button
                                                onClick={() => setSelectedProduct(null)}
                                                className="p-1 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-stone-100"
                                                aria-label="Cerrar ficha"
                                            >
                                                <X className="h-5 w-5" />
                                            </button>
                                        </div>

                                        <p className="text-xs font-bold uppercase tracking-wider text-[#9B111E] mb-3">
                                            {selectedProduct.material}
                                        </p>

                                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
                                            {selectedProduct.description}
                                        </p>

                                        <div className="border-t border-stone-100 pt-3 mb-5">
                                            <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 mb-2">
                                                Características incluidas
                                            </p>
                                            <ul className="space-y-1.5">
                                                {selectedProduct.specs.map((spec, i) => (
                                                    <li
                                                        key={i}
                                                        className="flex items-start gap-2 text-xs text-neutral-700"
                                                    >
                                                        <CheckCircle2 className="h-3.5 w-3.5 text-[#9B111E] shrink-0 mt-0.5" />
                                                        <span>{spec}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <a
                                            href={getWhatsAppUrl(selectedProduct.name)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block"
                                        >
                                            <Button className="w-full bg-[#9B111E] hover:bg-[#7A0C17] text-white h-10 text-xs font-semibold">
                                                <MessageCircle className="h-4 w-4 mr-2" /> Consultar valor por WhatsApp
                                            </Button>
                                        </a>
                                        <a href="tel:+56452123456" className="block">
                                            <Button
                                                variant="outline"
                                                className="w-full border-stone-300 text-neutral-700 h-9 text-xs font-semibold"
                                            >
                                                <Phone className="h-3.5 w-3.5 mr-2 text-[#9B111E]" /> Llamar a sala de
                                                ventas
                                            </Button>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* ============ BOTÓN FLOTANTE DE WHATSAPP ============ */}
                <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contactar por WhatsApp"
                    className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-white hover:bg-stone-50 text-neutral-900 border border-stone-200 px-3.5 py-2.5 rounded-full shadow-xl transition-transform hover:scale-105"
                >
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <MessageCircle className="h-4 w-4 text-[#9B111E]" />
                    <span className="text-xs font-bold pr-0.5 hidden sm:inline">WhatsApp 24/7</span>
                </a>
            </div>
        </>
    );
}