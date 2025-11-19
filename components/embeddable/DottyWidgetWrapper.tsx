'use client'

import DottyWidget from './DottyWidget'

export default function DottyWidgetWrapper() {
  return (
    <DottyWidget
      config={{
        primaryColor: '#009ba8',
        secondaryColor: '#007d87',
        companyName: 'SanPetrol XXI',
        whatsappNumber: '5219933534476',
        email: 'contacto@sanpetrol.mx',

        welcomeMessage: `Bienvenido a SanPetrol XXI

Soy Dotty, su asistente virtual especializado en servicios petroleros.

Ofrecemos soluciones integrales con tecnología de vanguardia y personal certificado para operaciones en campos de PEMEX.

Powered by Superdot

¿Cómo puedo asistirle?`,

        quickQuestions: [
          { question: 'Servicios de Pozo', category: 'well-services' },
          { question: 'Bombeo y Estimulación', category: 'pumping' },
          { question: 'Equipos Especializados', category: 'equipment' },
          { question: 'Solicitar Cotización', category: 'quote' },
          { question: 'Certificaciones ISO', category: 'certifications' },
          { question: 'Contacto Inmediato', category: 'contact' },
        ],

        customResponses: {
          'well-services': {
            text: `**Servicios de Pozo - Tecnología de Vanguardia**

Operaciones especializadas con los más altos estándares de la industria:

• **Medición de Hidrocarburos** - Sistemas SCADA en tiempo real
• **Tubería Flexible (Coiled Tubing)** - Operaciones de precisión
• **Línea de Acero (Wireline)** - Registros y intervenciones
• **Inducción Mecánica** - Optimización de producción
• **Monitoreo 24/7** - Control total de operaciones

Certificados ISO 9001, 45001 y 14001

¿Le gustaría conocer más sobre algún servicio específico?`,
            options: [
              { label: 'Solicitar Cotización', value: 'whatsapp' },
              { label: 'Hablar con Especialista', value: 'video' },
              { label: 'Información Técnica', value: 'email' },
            ],
          },

          'pumping': {
            text: `**Bombeo y Estimulación - Alta Presión**

Servicios especializados para optimización de pozos petroleros:

• **Bombeos hasta 15,000 psi** - Equipos de última generación
• **Estimulación Química y Ácida** - Mejora de productividad
• **Inyección de Químicos** - Tratamientos especializados
• **Flush By** - Reacondicionamiento de pozos
• **Unidades Mezcladoras** - Preparación de fluidos

Experiencia comprobada en campos de PEMEX.

¿Necesita asesoría técnica sobre estos servicios?`,
            options: [
              { label: 'Contactar Área Técnica', value: 'whatsapp' },
              { label: 'Agendar Videoconferencia', value: 'video' },
              { label: 'Enviar Requerimientos', value: 'email' },
            ],
          },

          'equipment': {
            text: `**Equipos Especializados y Servicios Auxiliares**

Renta de equipos y soluciones integrales:

• **Transporte de Fluidos** - Logística especializada
• **Aceite Caliente** - Hasta 120°C
• **Tubería y Accesorios** - Inventario completo
• **Herramientas de Completación** - Tecnología avanzada
• **Rehabilitación de Plantas** - Proyectos llave en mano
• **Servicios Auxiliares** - Soporte integral

¿Requiere información sobre disponibilidad y especificaciones?`,
            options: [
              { label: 'Consultar Disponibilidad', value: 'whatsapp' },
              { label: 'Cotización Personalizada', value: 'email' },
            ],
          },

          'quote': {
            text: `**Solicitud de Cotización**

Nuestro equipo comercial está listo para atenderle.

Para una cotización precisa, necesitaremos:

✓ Tipo de servicio requerido
✓ Ubicación del proyecto
✓ Especificaciones técnicas
✓ Tiempo estimado de operación
✓ Volúmenes aproximados

Puede contactarnos por:`,
            options: [
              { label: 'WhatsApp Directo', value: 'whatsapp' },
              { label: 'Correo Corporativo', value: 'email' },
              { label: 'Agendar Reunión', value: 'video' },
            ],
          },

          'certifications': {
            text: `**Certificaciones y Sistemas de Gestión**

SanPetrol XXI cuenta con las certificaciones más rigurosas de la industria:

🏆 **ISO 9001:2015** - Gestión de Calidad
🏆 **ISO 45001:2018** - Seguridad y Salud Ocupacional
🏆 **ISO 14001:2015** - Gestión Ambiental

Nuestro compromiso:
• Cero accidentes
• Operaciones sustentables
• Mejora continua
• Capacitación constante del personal
• Cumplimiento normativo PEMEX

¿Necesita documentación o información adicional?`,
            options: [
              { label: 'Solicitar Certificados', value: 'email' },
              { label: 'Hablar con Calidad', value: 'whatsapp' },
            ],
          },

          'contact': {
            text: `**Contacto Inmediato - SanPetrol XXI**

📍 **Ubicación:**
Torre Ankor - Tabasco 2000
Cd. Industrial, Villahermosa, Tabasco

📞 **Teléfono:**
+52 993 353 4476

📧 **Email:**
contacto@sanpetrol.mx

🕐 **Horario:**
Lunes a Viernes: 8:00 AM - 6:00 PM
Sábado: 9:00 AM - 2:00 PM

Para licitaciones: licitaciones@sanpetrol.mx

¿Cómo prefiere que le contactemos?`,
            options: [
              { label: 'WhatsApp Ahora', value: 'whatsapp' },
              { label: 'Llamada Telefónica', value: 'phone' },
              { label: 'Correo Electrónico', value: 'email' },
              { label: 'Videollamada', value: 'video' },
            ],
          },
        },

        siteContent: `
SanPetrol XXI S.A. de C.V. - Servicios Petroleros de Excelencia

SERVICIOS ESPECIALIZADOS:

1. SERVICIOS DE POZO:
   - Medición de Hidrocarburos con tecnología SCADA en tiempo real
   - Tubería Flexible (Coiled Tubing) para operaciones de precisión
   - Línea de Acero (Wireline) para registros e intervenciones
   - Inducción Mecánica para optimización de producción
   - Sistemas de monitoreo y control 24/7

2. BOMBEO Y ESTIMULACIÓN:
   - Bombeos de alta presión hasta 15,000 psi
   - Estimulación Química y Ácida de pozos
   - Inyección de Químicos especializados
   - Flush By (Reacondicionamiento de pozos)
   - Unidades Mezcladoras de última generación

3. EQUIPOS ESPECIALIZADOS:
   - Transporte de Fluidos petroleros
   - Aceite Caliente (hasta 120°C)
   - Renta de Tubería y Accesorios
   - Herramientas de Completación avanzadas
   - Rehabilitación de Plantas completas
   - Servicios Auxiliares integrales

CERTIFICACIONES:
- ISO 9001:2015 (Gestión de Calidad)
- ISO 45001:2018 (Seguridad y Salud Ocupacional)
- ISO 14001:2015 (Gestión Ambiental)

UBICACIÓN:
Torre Ankor - Tabasco 2000, Cd. Industrial
Villahermosa, Tabasco, México

CONTACTO:
Teléfono: +52 993 353 4476
Email: contacto@sanpetrol.mx
Licitaciones: licitaciones@sanpetrol.mx
Web: https://sanpetrolxxi.com

Horario de atención:
Lunes a Viernes: 8:00 AM - 6:00 PM
Sábado: 9:00 AM - 2:00 PM
Domingo: Cerrado

Empresa líder en servicios petroleros para campos de PEMEX.
Personal certificado y tecnología de vanguardia.
Compromiso con seguridad, calidad y medio ambiente.
        `,
      }}
    />
  )
}
