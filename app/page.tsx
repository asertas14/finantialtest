import { LeadForm } from "@/components/lead-form"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  TrendingUp,
  Shield,
  Users,
  BookOpen,
  CheckCircle2,
  Star,
  Clock,
  Award,
  Target,
  Zap,
  DollarSign,
  BarChart3,
} from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#007A33] to-[#00A651] rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">FinanzasPro</span>
            </div>
            <Button className="bg-[#007A33] hover:bg-[#00A651] text-white font-semibold">Comenzar Ahora</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section - Técnica Hormozi: Gran promesa + Urgencia */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-[#007A33]/10 text-[#007A33] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                <Zap className="w-4 h-4" />
                Solo quedan 23 cupos este mes
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 text-balance leading-tight">
                Domina tus finanzas y construye <span className="text-[#007A33]">riqueza real</span> en 90 días
              </h1>

              <p className="text-xl text-gray-600 mb-8 text-pretty leading-relaxed">
                El sistema completo que han usado más de 10,000 personas para pasar de vivir al día a tener libertad
                financiera. Sin trucos, sin promesas vacías.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  "Aprende a invertir como los profesionales (sin necesitar millones)",
                  "Elimina deudas y construye un fondo de emergencia sólido",
                  "Crea múltiples fuentes de ingreso pasivo",
                  "Planifica tu retiro anticipado con estrategias probadas",
                ].map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#007A33] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#007A33] to-[#00A651] hover:from-[#00A651] hover:to-[#007A33] text-white font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Acceder al Programa Completo →
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#007A33] text-[#007A33] hover:bg-[#007A33] hover:text-white font-semibold px-8 py-6 bg-transparent"
                >
                  Ver Testimonios
                </Button>
              </div>

              <div className="mt-8 flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-[#007A33]" />
                  <span>Garantía 30 días</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#007A33]" />
                  <span>+10,000 estudiantes</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Acceso Inmediato</h3>
                  <p className="text-gray-600">Comienza tu transformación financiera hoy</p>
                </div>

                <LeadForm />

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[#BA9653] text-[#BA9653]" />
                    ))}
                  </div>
                  <p className="text-center text-sm text-gray-600">Valorado 4.9/5 por más de 2,500 estudiantes</p>
                </div>
              </div>

              {/* Floating stats */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-lg p-4 border border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#007A33]/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-[#007A33]" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">$47K</div>
                    <div className="text-xs text-gray-600">Ahorro promedio</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof - Técnica Hormozi: Prueba social masiva */}
      <section className="py-12 bg-[#007A33] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10,247</div>
              <div className="text-white/80">Estudiantes Activos</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">$2.3M</div>
              <div className="text-white/80">Ahorrados en Total</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9/5</div>
              <div className="text-white/80">Calificación Promedio</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">90 días</div>
              <div className="text-white/80">Para Ver Resultados</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Agitation - Técnica Hormozi: Dolor antes de solución */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">¿Te suena familiar?</h2>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            {[
              "Vives de quincena en quincena sin poder ahorrar",
              "No sabes por dónde empezar a invertir (y te da miedo perder dinero)",
              "Las deudas te quitan el sueño cada noche",
              "Ves cómo otros prosperan mientras tú te quedas atrás",
            ].map((problem, i) => (
              <Card key={i} className="border-2 border-red-200 bg-white">
                <CardContent className="p-6">
                  <p className="text-gray-700 font-medium">{problem}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 p-8 bg-white rounded-2xl shadow-lg border-2 border-[#007A33]">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">La buena noticia: No es tu culpa</h3>
            <p className="text-lg text-gray-600 text-pretty leading-relaxed">
              Nadie te enseñó esto en la escuela. El sistema está diseñado para mantenerte en la rueda del hámster. Pero
              hay una salida, y está más cerca de lo que piensas.
            </p>
          </div>
        </div>
      </section>

      {/* Value Stack - Técnica Hormozi: Apilar valor */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Todo lo que obtienes hoy</h2>
            <p className="text-xl text-gray-600">
              Valor total: <span className="line-through">$4,997</span> → Tu precio:{" "}
              <span className="text-[#007A33] font-bold">$497</span>
            </p>
          </div>

          <div className="space-y-4">
            {[
              { name: "Programa Completo de Educación Financiera (12 módulos)", value: "$1,997", icon: BookOpen },
              { name: "Masterclass de Inversiones en Bolsa", value: "$997", icon: BarChart3 },
              { name: "Plantillas de Presupuesto y Planificación", value: "$297", icon: Target },
              { name: "Acceso a Comunidad Privada de por Vida", value: "$497", icon: Users },
              { name: "Sesiones de Q&A en Vivo Mensuales", value: "$697", icon: Award },
              { name: "Calculadora de Libertad Financiera", value: "$197", icon: DollarSign },
              { name: "Guía de Eliminación de Deudas", value: "$197", icon: CheckCircle2 },
              { name: "BONUS: Curso de Ingresos Pasivos", value: "$497", icon: Zap },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-200 hover:border-[#007A33] transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#007A33]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-[#007A33]" />
                  </div>
                  <span className="font-semibold text-gray-900">{item.name}</span>
                </div>
                <span className="text-[#007A33] font-bold text-lg">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-br from-[#007A33] to-[#00A651] rounded-2xl text-white text-center">
            <div className="text-5xl font-bold mb-2">$497</div>
            <div className="text-xl mb-6">Pago único. Acceso de por vida.</div>
            <Button size="lg" className="bg-white text-[#007A33] hover:bg-gray-100 font-bold text-lg px-12 py-6">
              Sí, quiero acceso completo ahora →
            </Button>
            <p className="mt-4 text-sm text-white/80">⏰ Oferta válida solo para los próximos 23 cupos</p>
          </div>
        </div>
      </section>

      {/* Testimonials - Técnica Hormozi: Resultados específicos */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-4">Resultados reales de personas reales</h2>
          <p className="text-center text-gray-600 mb-16">No promesas vacías. Estos son resultados verificados.</p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "María González",
                result: "Ahorró $23,000 en 6 meses",
                quote:
                  "Pasé de tener $0 ahorrados a construir mi fondo de emergencia completo. Ahora duermo tranquila.",
                image: "/professional-woman-diverse.png",
              },
              {
                name: "Carlos Ramírez",
                result: "Eliminó $45K en deudas",
                quote:
                  "Seguí el plan al pie de la letra. En 8 meses estaba libre de deudas. Cambió mi vida completamente.",
                image: "/professional-man.jpg",
              },
              {
                name: "Ana Martínez",
                result: "Genera $3,500/mes pasivos",
                quote: "Ahora tengo 3 fuentes de ingreso pasivo. Renuncié a mi trabajo y vivo de mis inversiones.",
                image: "/professional-woman-smiling.png",
              },
            ].map((testimonial, i) => (
              <Card key={i} className="bg-white border-2 border-gray-200 hover:border-[#007A33] transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#BA9653] text-[#BA9653]" />
                    ))}
                  </div>

                  <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>

                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <div className="font-bold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-[#007A33] font-semibold">{testimonial.result}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee - Técnica Hormozi: Reversión de riesgo */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-12 border-2 border-[#007A33] text-center">
            <Shield className="w-20 h-20 text-[#007A33] mx-auto mb-6" />

            <h2 className="text-3xl font-bold text-gray-900 mb-4">Garantía de Satisfacción Total de 30 Días</h2>

            <p className="text-lg text-gray-600 mb-6 text-pretty leading-relaxed">
              Prueba el programa completo durante 30 días. Si no ves resultados tangibles o no estás 100% satisfecho, te
              devolvemos cada centavo. Sin preguntas. Sin letra pequeña.
            </p>

            <div className="inline-flex items-center gap-2 bg-[#007A33]/10 text-[#007A33] px-6 py-3 rounded-full font-semibold">
              <CheckCircle2 className="w-5 h-5" />
              El riesgo es 100% nuestro, no tuyo
            </div>
          </div>
        </div>
      </section>

      {/* Urgency & Scarcity - Técnica Hormozi: Urgencia real */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#007A33] to-[#00A651] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <Clock className="w-16 h-16 mx-auto mb-6" />

          <h2 className="text-4xl font-bold mb-6">Solo aceptamos 50 estudiantes por mes</h2>

          <p className="text-xl mb-8 text-white/90 text-pretty leading-relaxed">
            Para mantener la calidad del soporte y la comunidad, limitamos el acceso. Ya se han registrado 27 personas
            este mes.
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-8 inline-block">
            <div className="text-5xl font-bold mb-2">23</div>
            <div className="text-lg">Cupos restantes</div>
          </div>

          <Button
            size="lg"
            className="bg-white text-[#007A33] hover:bg-gray-100 font-bold text-xl px-12 py-8 shadow-2xl"
          >
            Asegurar mi cupo ahora →
          </Button>

          <p className="mt-6 text-sm text-white/80">⚠️ Una vez llenos, la siguiente apertura es en 30 días</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Preguntas Frecuentes</h2>

          <div className="space-y-6">
            {[
              {
                q: "¿Necesito experiencia previa en finanzas?",
                a: "No. El programa está diseñado para principiantes absolutos. Empezamos desde cero y te llevamos paso a paso.",
              },
              {
                q: "¿Cuánto tiempo necesito dedicarle?",
                a: "Con 2-3 horas por semana es suficiente. El contenido está diseñado para personas ocupadas.",
              },
              {
                q: "¿Funciona si tengo deudas?",
                a: "Absolutamente. Tenemos un módulo completo dedicado a eliminar deudas de forma estratégica.",
              },
              {
                q: "¿Qué pasa si no veo resultados?",
                a: "Tienes 30 días de garantía total. Si no estás satisfecho, te devolvemos el 100% de tu dinero.",
              },
            ].map((faq, i) => (
              <Card key={i} className="bg-white border border-gray-200">
                <CardContent className="p-6">
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{faq.q}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Tu futuro financiero empieza hoy</h2>

          <p className="text-xl text-gray-600 mb-12 text-pretty leading-relaxed">
            Dentro de 90 días, puedes estar en el mismo lugar donde estás ahora... o puedes estar en camino a la
            libertad financiera. La decisión es tuya.
          </p>

          <Button
            size="lg"
            className="bg-gradient-to-r from-[#007A33] to-[#00A651] hover:from-[#00A651] hover:to-[#007A33] text-white font-bold text-xl px-12 py-8 shadow-2xl hover:shadow-3xl transition-all duration-300"
          >
            Comenzar mi transformación ahora →
          </Button>

          <p className="mt-6 text-sm text-gray-500">🔒 Pago seguro • 💯 Garantía 30 días • ⚡ Acceso inmediato</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#007A33] to-[#00A651] rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold">FinanzasPro</span>
          </div>
          <p className="text-gray-400 mb-4">Transformando vidas a través de la educación financiera</p>
          <p className="text-sm text-gray-500">© 2025 FinanzasPro. Todos los derechos reservados.</p>
        </div>
      </footer>

      <WhatsAppButton />
    </div>
  )
}
