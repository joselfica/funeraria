import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface FormData {
    full_name: string;
    rut: string;
    gender: string;
    birth_date: string;
    death_date: string;
    death_time: string;
    death_certificate_number: string;
    death_certificate_office: string;
    death_certificate_date: string;
    cause_of_death: string;
    death_location: string;
    current_location: string;
    cemetery: string;
    niche_location: string;
    publish_obituary: boolean;
    obituary_until: string;
    funeral_info: string;
    epitaph: string;
    notes: string;
}

export default function DeceasedCreate() {
    const { data, setData, post, processing, errors } = useForm<FormData>({
        full_name: '',
        rut: '',
        gender: '',
        birth_date: '',
        death_date: '',
        death_time: '',
        death_certificate_number: '',
        death_certificate_office: '',
        death_certificate_date: '',
        cause_of_death: '',
        death_location: '',
        current_location: '',
        cemetery: '',
        niche_location: '',
        publish_obituary: false,
        obituary_until: '',
        funeral_info: '',
        epitaph: '',
        notes: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/deceased');
    };

    return (
        <>
            <Head title="Nuevo Fallecido" />

            <div className="p-6 max-w-4xl">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">Registrar Fallecido</h1>
                    <p className="text-muted-foreground mt-1">
                        Los datos personales y sensibles están protegidos por encriptación.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* 1. Datos personales */}
                    <Card>
                        <CardHeader>
                            <CardTitle>1. Datos Personales</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="full_name">Nombre completo *</Label>
                                    <Input
                                        id="full_name"
                                        value={data.full_name}
                                        onChange={(e) => setData('full_name', e.target.value)}
                                        placeholder="Juan Pérez González"
                                        required
                                    />
                                    {errors.full_name && <p className="text-sm text-destructive mt-1">{errors.full_name}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="rut">RUT *</Label>
                                    <Input
                                        id="rut"
                                        value={data.rut}
                                        onChange={(e) => setData('rut', e.target.value)}
                                        placeholder="12.345.678-9"
                                        required
                                    />
                                    {errors.rut && <p className="text-sm text-destructive mt-1">{errors.rut}</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="gender">Género</Label>
                                    <select
                                        id="gender"
                                        value={data.gender}
                                        onChange={(e) => setData('gender', e.target.value)}
                                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        <option value="">Sin especificar</option>
                                        <option value="M">Masculino</option>
                                        <option value="F">Femenino</option>
                                        <option value="otro">Otro</option>
                                    </select>
                                </div>
                                <div>
                                    <Label htmlFor="birth_date">Fecha de nacimiento</Label>
                                    <Input
                                        id="birth_date"
                                        type="date"
                                        value={data.birth_date}
                                        onChange={(e) => setData('birth_date', e.target.value)}
                                    />
                                    {errors.birth_date && <p className="text-sm text-destructive mt-1">{errors.birth_date}</p>}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 2. Fallecimiento */}
                    <Card>
                        <CardHeader>
                            <CardTitle>2. Datos del Fallecimiento</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="death_date">Fecha de fallecimiento *</Label>
                                    <Input
                                        id="death_date"
                                        type="date"
                                        value={data.death_date}
                                        onChange={(e) => setData('death_date', e.target.value)}
                                        required
                                    />
                                    {errors.death_date && <p className="text-sm text-destructive mt-1">{errors.death_date}</p>}
                                </div>
                                <div>
                                    <Label htmlFor="death_time">Hora de fallecimiento</Label>
                                    <Input
                                        id="death_time"
                                        type="time"
                                        value={data.death_time}
                                        onChange={(e) => setData('death_time', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="cause_of_death">Causa del fallecimiento</Label>
                                <textarea
                                    id="cause_of_death"
                                    value={data.cause_of_death}
                                    onChange={(e) => setData('cause_of_death', e.target.value)}
                                    rows={2}
                                    placeholder="Este dato se almacena encriptado..."
                                    className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                                />
                                <p className="text-xs text-muted-foreground mt-1">
                                    🔒 Este campo se almacena encriptado en la base de datos
                                </p>
                            </div>

                            <div>
                                <Label htmlFor="death_location">Lugar del fallecimiento</Label>
                                <Input
                                    id="death_location"
                                    value={data.death_location}
                                    onChange={(e) => setData('death_location', e.target.value)}
                                    placeholder="Hospital Dr. Hernán Henríquez Aravena, domicilio, etc."
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* 3. Certificado de defunción */}
                    <Card>
                        <CardHeader>
                            <CardTitle>3. Certificado de Defunción</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="death_certificate_number">Número de certificado</Label>
                                    <Input
                                        id="death_certificate_number"
                                        value={data.death_certificate_number}
                                        onChange={(e) => setData('death_certificate_number', e.target.value)}
                                        placeholder="CERT-2026-0001"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="death_certificate_date">Fecha de emisión</Label>
                                    <Input
                                        id="death_certificate_date"
                                        type="date"
                                        value={data.death_certificate_date}
                                        onChange={(e) => setData('death_certificate_date', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="death_certificate_office">Oficina emisora</Label>
                                <Input
                                    id="death_certificate_office"
                                    value={data.death_certificate_office}
                                    onChange={(e) => setData('death_certificate_office', e.target.value)}
                                    placeholder="Registro Civil Temuco"
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* 4. Ubicación */}
                    <Card>
                        <CardHeader>
                            <CardTitle>4. Ubicación Actual</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label htmlFor="current_location">Lugar de velatorio / ubicación actual</Label>
                                <Input
                                    id="current_location"
                                    value={data.current_location}
                                    onChange={(e) => setData('current_location', e.target.value)}
                                    placeholder="Capilla Casa Matriz · Manuel Montt #1991, Temuco"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="cemetery">Cementerio / Crematorio</Label>
                                    <Input
                                        id="cemetery"
                                        value={data.cemetery}
                                        onChange={(e) => setData('cemetery', e.target.value)}
                                        placeholder="Cementerio General de Temuco"
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="niche_location">Ubicación de nicho</Label>
                                    <Input
                                        id="niche_location"
                                        value={data.niche_location}
                                        onChange={(e) => setData('niche_location', e.target.value)}
                                        placeholder="Nicho 45, Fila 3"
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* 5. Obituario Público */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0">
                            <div>
                                <CardTitle>5. Obituario Público (Portada Web)</CardTitle>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Activar solo con autorización expresa de la familia. Vigencia por defecto: 15 días.
                                </p>
                            </div>
                            <label className="inline-flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={data.publish_obituary}
                                    onChange={(e) => setData('publish_obituary', e.target.checked)}
                                    className="h-4 w-4 rounded border-input accent-rose-800"
                                />
                                <span className="text-sm font-medium">Publicar en portada</span>
                            </label>
                        </CardHeader>

                        {data.publish_obituary && (
                            <CardContent className="space-y-4 pt-2 border-t">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label htmlFor="funeral_info">Horario de Misa / Responso / Funeral</Label>
                                        <Input
                                            id="funeral_info"
                                            value={data.funeral_info}
                                            onChange={(e) => setData('funeral_info', e.target.value)}
                                            placeholder="Misa hoy 15:00 hrs · Cementerio Parque del Sendero"
                                        />
                                        {errors.funeral_info && (
                                            <p className="text-sm text-destructive mt-1">{errors.funeral_info}</p>
                                        )}
                                    </div>
                                    <div>
                                        <Label htmlFor="obituary_until">Visible en portada hasta (opcional)</Label>
                                        <Input
                                            id="obituary_until"
                                            type="date"
                                            value={data.obituary_until}
                                            onChange={(e) => setData('obituary_until', e.target.value)}
                                        />
                                        {errors.obituary_until && (
                                            <p className="text-sm text-destructive mt-1">{errors.obituary_until}</p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="epitaph">Epitafio o dedicatoria familiar</Label>
                                    <Input
                                        id="epitaph"
                                        maxLength={255}
                                        value={data.epitaph}
                                        onChange={(e) => setData('epitaph', e.target.value)}
                                        placeholder="“Tu ejemplo de nobleza y cariño vivirá por siempre en nuestros corazones.”"
                                    />
                                    {errors.epitaph && (
                                        <p className="text-sm text-destructive mt-1">{errors.epitaph}</p>
                                    )}
                                </div>
                            </CardContent>
                        )}
                    </Card>

                    {/* 6. Notas */}
                    <Card>
                        <CardHeader>
                            <CardTitle>6. Observaciones</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <textarea
                                id="notes"
                                value={data.notes}
                                onChange={(e) => setData('notes', e.target.value)}
                                rows={3}
                                placeholder="Notas adicionales..."
                                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                            />
                        </CardContent>
                    </Card>

                    <div className="flex justify-end gap-2">
                        <Link href="/deceased">
                            <Button type="button" variant="outline">Cancelar</Button>
                        </Link>
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Guardando...' : 'Guardar Registro'}
                        </Button>
                    </div>
                </form>
            </div>
        </>
    );
}