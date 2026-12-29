export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string };

export interface Article {
  slug: string;
  title: { es: string; en: string };
  excerpt: { es: string; en: string };
  date: string;
  readTime: number;
  tags: string[];
  content: { es: ContentBlock[]; en: ContentBlock[] };
}

export const articles: Article[] = [
  {
    slug: "como-leer-la-inflacion-cuando-tus-costos-no-siguen-el-indice",
    date: "2026-12-28",
    readTime: 6,
    tags: ["Costos", "IPC", "PyMEs"],
    title: {
      es: "Cómo leer la inflación cuando tus costos no siguen el índice general",
      en: "How to read inflation when your costs do not follow the general index",
    },
    excerpt: {
      es: "El IPC general sirve para ubicarse. No alcanza si tu estructura depende de luz, gas, transporte o alquileres regulados. Esos precios pueden correr por otro carril.",
      en: "Headline CPI is useful for orientation. It is not enough if your cost structure depends on power, gas, transport, or regulated rents. Those prices can move on a different track.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Cuando una PyME habla de inflación, suele citar un solo número: el IPC del mes o el interanual. Ese dato ordena la conversación. No describe todos los costos. INDEC publica el nivel general, la inflación núcleo y los precios regulados. Crucé esas tres series para ver en qué momentos conviene dejar de mirar solo el índice general. La serie que usé llega a mayo 2026.",
        },
        {
          type: "heading",
          text: "Tres índices, tres preguntas",
        },
        {
          type: "paragraph",
          text: "El nivel general mezcla todos los precios del consumo. La núcleo saca estacionales y regulados, y se acerca más a la inflación de mercado. Los regulados agrupan tarifas y precios con intervención pública: varios servicios, transporte y otros valores que no se mueven todos los meses al mismo ritmo que una góndola.",
        },
        {
          type: "list",
          items: [
            "Si vendés productos de consumo masivo, el nivel general y la núcleo te dicen si tus precios acompañan al mercado.",
            "Si tu costo fuerte es luz, gas, agua o transporte, los regulados son la referencia más cercana.",
            "Si tus dos grupos de costos se mueven distinto, un solo porcentaje de aumento deja a un lado del negocio corto y al otro, pasado.",
          ],
        },
        {
          type: "heading",
          text: "En 2026 los regulados se despegaron",
        },
        {
          type: "paragraph",
          text: "En mayo 2026 el IPC general subió 2,15% en el mes y 33,2% interanual. La núcleo subió 1,9% mensual y 32,0% interanual. Los regulados subieron 2,4% en el mes y 44,5% interanual. El titular del mes no mostraba una disparada. El acumulado de doce meses, sí.",
        },
        {
          type: "paragraph",
          text: "Entre enero y mayo de 2026 el nivel general acumuló 14,7%. La núcleo, 13,8%. Los regulados, 20,3%. En marzo los regulados subieron 5,08%, contra 3,38% del índice general. En abril, 4,68% contra 2,58%. Una empresa que actualizó precios y costos solo con el IPC general en esos meses quedó corta frente a las tarifas.",
        },
        {
          type: "quote",
          text: "El índice general sirve para ubicarte. La decisión de precios sale de los costos que realmente pagás.",
        },
        {
          type: "heading",
          text: "El año también cambia la lectura",
        },
        {
          type: "paragraph",
          text: "En 2024 el nivel general acumuló 117,8% y los regulados 205,9%. En 2025 la foto fue otra: 31,6% general, 33,1% núcleo y 34,2% regulados. Quien se quedó con la brecha de 2024 leyó 2025 con un mapa viejo. Quien en 2026 volvió a usar solo el 33% interanual tampoco vio el 44,5% de los regulados.",
        },
        {
          type: "heading",
          text: "Tres números para el cierre del mes",
        },
        {
          type: "list",
          items: [
            "IPC general e interanual, para saber en qué contexto está el mercado.",
            "IPC de regulados, si tu estructura depende de tarifas y transporte.",
            "Tus propios costos críticos contra el mes anterior y contra el mismo mes del año pasado. El índice es contexto. Tu factura es el dato.",
          ],
        },
        {
          type: "paragraph",
          text: "Con esos tres números se puede decidir un precio, un recargo o un recorte con menos intuición. Si la factura de luz subió más que tus ventas, el problema no es el titular de inflación: es el margen de ese mes.",
        },
        {
          type: "paragraph",
          text: "Si querés armar esa lectura con tus costos y tus precios, escribime. En la primera conversación vemos qué series te sirven y qué indicador conviene seguir primero.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "When an SME talks about inflation, it usually quotes a single number: monthly or annual CPI. That figure frames the conversation. It does not describe every cost. INDEC publishes the headline index, core inflation, and regulated prices. I crossed those three series to see when it stops making sense to watch only the headline. The series I used runs through May 2026.",
        },
        {
          type: "heading",
          text: "Three indexes, three questions",
        },
        {
          type: "paragraph",
          text: "The headline index mixes all consumer prices. Core inflation strips out seasonal and regulated items, and sits closer to market inflation. Regulated prices group tariffs and publicly influenced prices: several utilities, transport, and other values that do not move every month at the same pace as a shelf price.",
        },
        {
          type: "list",
          items: [
            "If you sell consumer goods, headline and core CPI tell you whether your prices are keeping up with the market.",
            "If your heavy cost is power, gas, water, or transport, regulated prices are the closer reference.",
            "If those two cost groups move differently, a single increase leaves one side of the business short and the other overshot.",
          ],
        },
        {
          type: "heading",
          text: "In 2026 regulated prices pulled away",
        },
        {
          type: "paragraph",
          text: "In May 2026 headline CPI rose 2.15% in the month and 33.2% year over year. Core inflation rose 1.9% monthly and 32.0% annually. Regulated prices rose 2.4% in the month and 44.5% year over year. The monthly headline did not show a spike. The twelve-month accumulation did.",
        },
        {
          type: "paragraph",
          text: "From January to May 2026 the headline index accumulated 14.7%. Core inflation, 13.8%. Regulated prices, 20.3%. In March regulated prices rose 5.08%, against 3.38% for the headline index. In April, 4.68% against 2.58%. A company that updated prices and costs only with headline CPI in those months fell short of the tariffs.",
        },
        {
          type: "quote",
          text: "The headline index helps you get oriented. The pricing decision comes from the costs you actually pay.",
        },
        {
          type: "heading",
          text: "The year also changes the reading",
        },
        {
          type: "paragraph",
          text: "In 2024 the headline index accumulated 117.8% and regulated prices 205.9%. In 2025 the picture was different: 31.6% headline, 33.1% core, and 34.2% regulated. Anyone who kept the 2024 gap read 2025 with an old map. Anyone who in 2026 again used only the 33% annual figure also missed the 44.5% in regulated prices.",
        },
        {
          type: "heading",
          text: "Three numbers for the monthly close",
        },
        {
          type: "list",
          items: [
            "Headline and annual CPI, to know the market context.",
            "Regulated CPI, if your structure depends on tariffs and transport.",
            "Your own critical costs against the previous month and the same month last year. The index is context. Your bill is the data.",
          ],
        },
        {
          type: "paragraph",
          text: "With those three numbers you can decide a price, a surcharge, or a cut with less guesswork. If the power bill rose more than your sales, the problem is not the inflation headline: it is that month's margin.",
        },
        {
          type: "paragraph",
          text: "If you want to build that reading with your costs and your prices, reach out. In the first conversation we can see which series are useful and which indicator is worth tracking first.",
        },
      ],
    },
  },
  {
    slug: "como-leer-un-tablero-comercial-de-ventas",
    date: "2026-12-19",
    readTime: 7,
    tags: ["Power BI", "Ventas", "Márgenes"],
    title: {
      es: "Cómo leer un tablero comercial de ventas sin quedarte en el total",
      en: "How to read a commercial sales dashboard without stopping at the total",
    },
    excerpt: {
      es: "Un tablero puede mostrar ventas altas y un margen sano, y aun así esconder el problema. La lectura útil empieza cuando abrís el total por canal, zona y categoría.",
      en: "A dashboard can show strong sales and a healthy margin and still hide the problem. The useful reading starts when you open the total by channel, region, and category.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Armé un tablero comercial en Power BI sobre un set de ventas de tecnología: 1.000 órdenes, 200 clientes y operaciones entre julio 2022 y enero 2023. El inicio muestra lo que cualquier dueño quiere ver primero: ventas por $131,1 millones y margen bruto de 31,4%. Ese número sirve para ubicarse. No alcanza para decidir.",
        },
        {
          type: "paragraph",
          text: "La pregunta correcta no es si el total está bien. Es de dónde sale ese total, qué lo sostiene y qué lo está diluyendo. En este caso, el margen general se ve estable. El mix de productos, no.",
        },
        {
          type: "heading",
          text: "Primero: el total, después el corte",
        },
        {
          type: "paragraph",
          text: "El canal digital concentró el 62,5% de las ventas y 610 de las 1.000 órdenes. El canal físico aportó el 37,5% restante. Hasta ahí, parece un negocio más digital que de mostrador. Pero el margen de ambos canales fue casi el mismo: 31,4% en digital y 31,5% en físico. El canal explica volumen. No explica rentabilidad.",
        },
        {
          type: "paragraph",
          text: "Buenos Aires concentró el 59,5% de las ventas. Santa Fe y Córdoba quedaron cerca del 13% cada una. Esa concentración importa para stock, logística y foco comercial. Tampoco dice, por sí sola, si esas ventas dejan margen.",
        },
        {
          type: "quote",
          text: "Un KPI de inicio sirve para saber si hay que mirar. La decisión aparece cuando el mismo número se abre por categoría.",
        },
        {
          type: "heading",
          text: "El mix que el 31,4% no muestra",
        },
        {
          type: "paragraph",
          text: "Los plotters representaron el 31% de las ventas y dejaron un margen del 20%. Las laptops representaron el 28,2% y dejaron un 40%. Dos familias con peso parecido en la facturación, y el doble de diferencia en lo que queda después del costo.",
        },
        {
          type: "paragraph",
          text: "Si el equipo comercial empuja plotters porque mueven ticket alto, el total de ventas puede crecer y el margen de la empresa puede quedarse quieto o bajar. El tablero de inicio no alerta eso. La vista por categoría, sí.",
        },
        {
          type: "heading",
          text: "Qué mirar cada semana",
        },
        {
          type: "list",
          items: [
            "Ventas y margen bruto del período, contra el período anterior. El total dice si hay que profundizar.",
            "Participación y margen por canal. Si un canal crece y su margen cae, hay descuentos, mix o costos que revisar.",
            "Participación y margen por provincia o ciudad. Una zona puede vender mucho y dejar poco.",
            "Las categorías que más facturan, con su margen al lado. El ranking de ventas sin margen es una lista incompleta.",
            "El mes en curso contra el mismo mes del año anterior, cuando haya historia. En este set, diciembre 2022 fue el pico, con $23,2 millones.",
          ],
        },
        {
          type: "heading",
          text: "Qué no hace falta para empezar",
        },
        {
          type: "paragraph",
          text: "No hace falta un modelo predictivo ni un sistema nuevo. Hace falta un modelo de datos ordenado: órdenes, detalle, clientes, productos y una tabla de ciudades. Con eso, Power Query limpia y Power BI muestra el mismo número cortado de varias formas.",
        },
        {
          type: "paragraph",
          text: "El tablero que armé tiene tres páginas: inicio con KPIs, resumen por provincia y ciudad, y una vista específica de Buenos Aires. Esa estructura alcanza para una PyME que hoy mira las ventas en una planilla y no ve el mix.",
        },
        {
          type: "paragraph",
          text: "Si tus reportes muestran el total y no te dicen qué categoría o canal está moviendo el margen, escribime. En la primera conversación podemos ver qué datos ya tenés y qué corte conviene armar primero.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "I built a commercial dashboard in Power BI on a technology sales dataset: 1,000 orders, 200 customers, and operations between July 2022 and January 2023. The home page shows what any owner wants to see first: ARS 131.1 million in sales and a 31.4% gross margin. That number is useful for orientation. It is not enough to decide.",
        },
        {
          type: "paragraph",
          text: "The right question is not whether the total looks fine. It is where that total comes from, what holds it up, and what is diluting it. In this case, the overall margin looks stable. The product mix does not.",
        },
        {
          type: "heading",
          text: "First the total, then the cut",
        },
        {
          type: "paragraph",
          text: "The digital channel accounted for 62.5% of sales and 610 of the 1,000 orders. The physical channel contributed the remaining 37.5%. So far, it looks like a business that sells more online than over the counter. But the margin in both channels was almost the same: 31.4% digital and 31.5% physical. Channel explains volume. It does not explain profitability.",
        },
        {
          type: "paragraph",
          text: "Buenos Aires accounted for 59.5% of sales. Santa Fe and Córdoba were close to 13% each. That concentration matters for stock, logistics, and commercial focus. It still does not say, by itself, whether those sales leave margin.",
        },
        {
          type: "quote",
          text: "A home-page KPI tells you whether to look closer. The decision appears when the same number is opened by category.",
        },
        {
          type: "heading",
          text: "The mix that 31.4% does not show",
        },
        {
          type: "paragraph",
          text: "Plotters represented 31% of sales and left a 20% margin. Laptops represented 28.2% and left 40%. Two families with similar weight in revenue, and twice the difference in what remains after cost.",
        },
        {
          type: "paragraph",
          text: "If the sales team pushes plotters because they move a high ticket, total sales can grow while company margin stays flat or falls. The home dashboard does not alert that. The category view does.",
        },
        {
          type: "heading",
          text: "What to review every week",
        },
        {
          type: "list",
          items: [
            "Sales and gross margin for the period, against the previous period. The total tells you whether to dig deeper.",
            "Share and margin by channel. If a channel grows and its margin falls, discounts, mix, or costs need a review.",
            "Share and margin by province or city. A region can sell a lot and leave little.",
            "The categories that invoice the most, with margin beside them. A sales ranking without margin is an incomplete list.",
            "The current month against the same month last year, once there is history. In this dataset, December 2022 was the peak, at ARS 23.2 million.",
          ],
        },
        {
          type: "heading",
          text: "What you do not need to start",
        },
        {
          type: "paragraph",
          text: "You do not need a predictive model or a new system. You need an ordered data model: orders, order lines, customers, products, and a city table. With that, Power Query cleans the data and Power BI shows the same number cut in several ways.",
        },
        {
          type: "paragraph",
          text: "The dashboard I built has three pages: a KPI home, a province and city summary, and a specific Buenos Aires view. That structure is enough for an SME that currently reads sales in a spreadsheet and cannot see the mix.",
        },
        {
          type: "paragraph",
          text: "If your reports show the total and do not tell you which category or channel is moving margin, reach out. In the first conversation we can see which data you already have and which cut is worth building first.",
        },
      ],
    },
  },
  {
    slug: "salarios-e-inflacion-como-leer-el-costo-laboral",
    date: "2026-12-12",
    readTime: 6,
    tags: ["Costos", "Salarios", "PyMEs"],
    title: {
      es: "Salarios e inflación: cómo leer el costo laboral de una PyME",
      en: "Wages and inflation: how to read an SME's labor cost",
    },
    excerpt: {
      es: "Que el salario promedio le gane o le empate a la inflación no dice cuánto te cuesta tu equipo. El promedio nacional tampoco sirve como referencia local.",
      en: "Whether the average wage beats or ties inflation does not tell you what your team costs. The national average is also a poor local benchmark.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Cuando una PyME habla de costos, suele mirar mercadería, alquiler y servicios. El costo laboral aparece después, muchas veces como un número de liquidación y no como una serie. Crucé la remuneración promedio de los trabajadores registrados del sector privado, publicada por OEDE, con el IPC de INDEC. El objetivo no fue armar un ranking de provincias. Fue ver qué preguntas puede responder esa comparación.",
        },
        {
          type: "heading",
          text: "El promedio nacional no es tu mercado",
        },
        {
          type: "paragraph",
          text: "En noviembre 2025 el salario promedio registrado en Chaco fue $1.329.194. El promedio nacional fue $1.845.743. La diferencia es de 28%. En diciembre, con el aguinaldo, Chaco llegó a $1.986.799 y el total país a $2.774.423. La brecha se mantuvo.",
        },
        {
          type: "paragraph",
          text: "Si una empresa chaqueña usa el promedio nacional para presupuestar sueldos, parte de un número que no describe su mercado. Si usa solo su propia liquidación y no la compara con nada, tampoco ve si se está alejando o acercando al entorno.",
        },
        {
          type: "quote",
          text: "El salario de tu equipo se lee contra tres referencias: tu propia historia, la inflación y el promedio de tu provincia.",
        },
        {
          type: "heading",
          text: "Empatar la inflación no cierra la discusión",
        },
        {
          type: "paragraph",
          text: "Entre noviembre 2024 y noviembre 2025, el salario promedio en Chaco subió 31,0%. El promedio nacional subió 30,8%. El IPC interanual de noviembre 2025 fue 31,4%. En ese corte, los salarios registrados acompañaron de cerca a los precios. Eso no significa que el costo laboral haya dejado de importar.",
        },
        {
          type: "list",
          items: [
            "Si tus precios subieron menos que tus sueldos, el margen se achica aunque el salario 'le gane' a la inflación en el promedio provincial.",
            "Si tu plantel tiene una composición distinta al promedio —más personal calificado, más horas extra, más antigüedad— tu costo puede moverse distinto a la serie de OEDE.",
            "Diciembre distorsiona la lectura: el aguinaldo sube el promedio y no es un aumento permanente. Comparar diciembre contra noviembre lleva a conclusiones falsas.",
          ],
        },
        {
          type: "heading",
          text: "La inflación no se detuvo en diciembre",
        },
        {
          type: "paragraph",
          text: "La serie salarial que usé llega a diciembre 2025. El IPC sigue después. En mayo 2026 la inflación interanual fue 33,2% y la mensual, 2,15%. Los precios regulados, donde entran varios servicios, subieron 44,5% interanual. Una PyME que congeló su lectura de costos en el cierre de 2025 ya está mirando un mapa viejo.",
        },
        {
          type: "heading",
          text: "Tres números para revisar cada mes",
        },
        {
          type: "list",
          items: [
            "Costo laboral total de tu empresa, incluyendo cargas, contra el mes anterior y contra el mismo mes del año pasado.",
            "Ese costo como porcentaje de las ventas. Si las ventas no acompañan, el problema no es solo el aumento: es la productividad comercial.",
            "IPC del mes y, si tu estructura depende de luz, gas o transporte, también el IPC de regulados. El nivel general puede quedarse corto.",
          ],
        },
        {
          type: "paragraph",
          text: "Con esos tres números ya se puede conversar un aumento, un precio o un turno extra con evidencia. El promedio provincial sirve de contexto. La decisión sale de tu propia serie.",
        },
        {
          type: "paragraph",
          text: "Si querés armar esa lectura para tu PyME, con tus sueldos y tus ventas, escribime. En la primera conversación vemos qué datos ya tenés y qué indicador conviene seguir primero.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "When an SME talks about costs, it usually looks at goods, rent, and utilities. Labor cost often shows up later, as a payroll total rather than a series. I crossed the average pay of registered private-sector workers, published by OEDE, with INDEC's CPI. The goal was not to rank provinces. It was to see which questions that comparison can answer.",
        },
        {
          type: "heading",
          text: "The national average is not your market",
        },
        {
          type: "paragraph",
          text: "In November 2025 the average registered wage in Chaco was ARS 1,329,194. The national average was ARS 1,845,743. The gap is 28%. In December, with the year-end bonus, Chaco reached ARS 1,986,799 and the country total ARS 2,774,423. The gap held.",
        },
        {
          type: "paragraph",
          text: "If a company in Chaco uses the national average to budget wages, it starts from a number that does not describe its market. If it uses only its own payroll and compares it with nothing, it also cannot see whether it is moving away from or closer to its surroundings.",
        },
        {
          type: "quote",
          text: "Your team's wage is read against three references: your own history, inflation, and your province's average.",
        },
        {
          type: "heading",
          text: "Matching inflation does not close the discussion",
        },
        {
          type: "paragraph",
          text: "Between November 2024 and November 2025, the average wage in Chaco rose 31.0%. The national average rose 30.8%. Annual CPI in November 2025 was 31.4%. In that cut, registered wages closely tracked prices. That does not mean labor cost stopped mattering.",
        },
        {
          type: "list",
          items: [
            "If your prices rose less than your wages, margin shrinks even if wages 'beat' inflation in the provincial average.",
            "If your staff mix differs from the average — more skilled roles, more overtime, more seniority — your cost can move differently from the OEDE series.",
            "December distorts the reading: the year-end bonus lifts the average and is not a permanent raise. Comparing December with November leads to false conclusions.",
          ],
        },
        {
          type: "heading",
          text: "Inflation did not stop in December",
        },
        {
          type: "paragraph",
          text: "The wage series I used runs through December 2025. CPI continues after that. In May 2026 annual inflation was 33.2% and monthly inflation was 2.15%. Regulated prices, which include several utilities, rose 44.5% year over year. An SME that froze its cost reading at the end of 2025 is already looking at an old map.",
        },
        {
          type: "heading",
          text: "Three numbers to review every month",
        },
        {
          type: "list",
          items: [
            "Your company's total labor cost, including contributions, against the previous month and the same month last year.",
            "That cost as a percentage of sales. If sales do not keep up, the problem is not only the raise: it is commercial productivity.",
            "Monthly CPI and, if your cost structure depends on power, gas, or transport, regulated CPI as well. The general index can fall short.",
          ],
        },
        {
          type: "paragraph",
          text: "With those three numbers you can already discuss a raise, a price, or an extra shift with evidence. The provincial average is context. The decision comes from your own series.",
        },
        {
          type: "paragraph",
          text: "If you want to build that reading for your SME, with your wages and your sales, reach out. In the first conversation we can see which data you already have and which indicator is worth tracking first.",
        },
      ],
    },
  },
  {
    slug: "cuando-un-modelo-predictivo-tiene-sentido",
    date: "2026-05-27",
    readTime: 7,
    tags: ["Automatización", "Machine Learning", "Proyectos de Datos"],
    title: {
      es: "¿Cuándo tiene sentido un modelo predictivo para tu empresa?",
      en: "When does a predictive model actually make sense for your business?",
    },
    excerpt: {
      es: "No toda empresa necesita Machine Learning. Pero hay señales concretas que indican cuándo un modelo predictivo deja de ser un lujo técnico y se convierte en una decisión de negocio.",
      en: "Not every company needs Machine Learning. But there are concrete signals that show when a predictive model stops being a technical luxury and becomes a business decision.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Hay una confusión frecuente en el mundo de los datos: se asocia Machine Learning con empresas tecnológicas grandes, con equipos de decenas de científicos de datos y presupuestos enormes. Pero la realidad es otra. Muchas empresas medianas —distribuidoras, retailers, servicios— ya tienen todo lo que necesitan para que un modelo predictivo les genere valor real. Lo que les falta no es tecnología: es saber cuándo tiene sentido dar ese paso.",
        },
        {
          type: "heading",
          text: "Primero: ¿qué es un modelo predictivo en términos simples?",
        },
        {
          type: "paragraph",
          text: "Un modelo predictivo es un sistema que aprende de tu historial de datos para anticipar lo que va a pasar. No adivina: calcula probabilidades basadas en patrones que ya existían en tu negocio pero que ningún reporte te mostraba. Puede predecir qué productos van a tener quiebre de stock la próxima semana, qué clientes tienen más chances de no renovar un contrato, o cuándo una máquina va a necesitar mantenimiento.",
        },
        {
          type: "quote",
          text: "La pregunta no es si tu empresa puede tener Machine Learning. La pregunta es si tiene el problema correcto para que valga la pena.",
        },
        {
          type: "heading",
          text: "Las 3 señales de que ya estás listo",
        },
        {
          type: "list",
          items: [
            "Tomás decisiones repetitivas con los mismos criterios: si cada semana hacés el mismo análisis para decidir qué comprar, a qué precio vender o a qué clientes llamar, ese proceso se puede modelar y automatizar.",
            "Tenés historial de datos acumulado: un modelo necesita aprender de algo. Si tenés al menos 12 a 18 meses de ventas, compras o comportamiento de clientes registrados, hay suficiente material para empezar.",
            "El costo del error es significativo: un quiebre de stock que cuesta ventas, una compra de más que inmoviliza capital, un cliente perdido por falta de seguimiento. Cuanto más caro sea equivocarse, más sentido tiene predecir.",
          ],
        },
        {
          type: "heading",
          text: "Las 3 señales de que todavía no es el momento",
        },
        {
          type: "list",
          items: [
            "Los datos básicos todavía no están ordenados: si no sabés exactamente cuánto vendiste el mes pasado por categoría, un modelo predictivo va a amplificar ese desorden, no resolverlo.",
            "No hay un proceso de decisión claro detrás: si el modelo predice algo pero nadie sabe qué hacer con esa información, el proyecto muere en el intento.",
            "Se busca el modelo como solución mágica: el Machine Learning no reemplaza el conocimiento del negocio. Es una herramienta que potencia decisiones que ya tienen lógica detrás.",
          ],
        },
        {
          type: "heading",
          text: "Un ejemplo concreto: predicción de demanda",
        },
        {
          type: "paragraph",
          text: "Una distribuidora con 800 SKUs activos gasta horas cada semana decidiendo qué reponer. El criterio es la experiencia del comprador más el stock actual. Funciona, pero falla cuando cambian las condiciones: temporada, un proveedor que entrega tarde, o un producto que de repente se pide más.",
        },
        {
          type: "paragraph",
          text: "Un modelo de predicción de demanda entrenado con 2 años de ventas, estacionalidad y tiempos de entrega del proveedor puede reducir ese tiempo de decisión de horas a minutos, y bajar los quiebres de stock entre un 20% y un 40%. No porque sea mágico — sino porque analiza más variables de las que cualquier persona puede procesar a la vez.",
        },
        {
          type: "heading",
          text: "Por dónde empezar sin gastar de más",
        },
        {
          type: "paragraph",
          text: "El error más común es invertir en tecnología antes de validar el problema. El camino correcto es al revés: primero definir claramente qué decisión querés mejorar, luego verificar que los datos existen y están disponibles, y recién ahí evaluar qué tan complejo necesita ser el modelo.",
        },
        {
          type: "paragraph",
          text: "Muchos problemas que parecen requerir Machine Learning se resuelven con un buen análisis estadístico y un pipeline de datos bien armado. Y los que sí requieren un modelo, generalmente empiezan con una versión simple que ya genera valor antes de volverse sofisticados.",
        },
        {
          type: "paragraph",
          text: "Si creés que tu empresa tiene un problema de este tipo, escribime. En la primera conversación podemos evaluar juntos si tiene sentido encararlo y cuál sería el camino más directo.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "There's a common misconception in the data world: Machine Learning gets associated with large tech companies, teams of dozens of data scientists, and enormous budgets. But the reality is different. Many mid-sized companies — distributors, retailers, service businesses — already have everything they need for a predictive model to generate real value. What they're missing isn't technology: it's knowing when it makes sense to take that step.",
        },
        {
          type: "heading",
          text: "First: what is a predictive model in plain terms?",
        },
        {
          type: "paragraph",
          text: "A predictive model is a system that learns from your data history to anticipate what's going to happen. It doesn't guess: it calculates probabilities based on patterns that already existed in your business but that no report was showing you. It can predict which products will have stockouts next week, which customers are most likely not to renew a contract, or when a machine will need maintenance.",
        },
        {
          type: "quote",
          text: "The question isn't whether your company can have Machine Learning. The question is whether it has the right problem to make it worthwhile.",
        },
        {
          type: "heading",
          text: "The 3 signs you're already ready",
        },
        {
          type: "list",
          items: [
            "You make repetitive decisions using the same criteria: if every week you do the same analysis to decide what to buy, at what price to sell, or which customers to call, that process can be modeled and automated.",
            "You have accumulated historical data: a model needs something to learn from. If you have at least 12 to 18 months of sales, purchasing, or customer behavior recorded, there's enough material to start.",
            "The cost of being wrong is significant: a stockout that costs sales, an overstock that ties up capital, a lost customer due to lack of follow-up. The more expensive the mistake, the more sense it makes to predict.",
          ],
        },
        {
          type: "heading",
          text: "The 3 signs it's not the right time yet",
        },
        {
          type: "list",
          items: [
            "Basic data isn't organized yet: if you don't know exactly how much you sold last month by category, a predictive model will amplify that disorder, not solve it.",
            "There's no clear decision process behind it: if the model predicts something but nobody knows what to do with that information, the project dies in the attempt.",
            "You're looking for the model as a magic solution: Machine Learning doesn't replace business knowledge. It's a tool that amplifies decisions that already have logic behind them.",
          ],
        },
        {
          type: "heading",
          text: "A concrete example: demand forecasting",
        },
        {
          type: "paragraph",
          text: "A distributor with 800 active SKUs spends hours every week deciding what to reorder. The criteria is the buyer's experience plus current stock levels. It works, but fails when conditions change: seasonality, a supplier who delivers late, or a product that suddenly gets more demand.",
        },
        {
          type: "paragraph",
          text: "A demand forecasting model trained on 2 years of sales, seasonality, and supplier lead times can reduce that decision time from hours to minutes, and cut stockouts by 20% to 40%. Not because it's magic — but because it analyzes more variables than any person can process at once.",
        },
        {
          type: "heading",
          text: "Where to start without overspending",
        },
        {
          type: "paragraph",
          text: "The most common mistake is investing in technology before validating the problem. The right path is the reverse: first clearly define which decision you want to improve, then verify that the data exists and is available, and only then evaluate how complex the model needs to be.",
        },
        {
          type: "paragraph",
          text: "Many problems that seem to require Machine Learning are solved with solid statistical analysis and a well-built data pipeline. And those that do require a model usually start with a simple version that already generates value before becoming sophisticated.",
        },
        {
          type: "paragraph",
          text: "If you think your company has a problem like this, reach out. In the first conversation we can evaluate together whether it makes sense to tackle it and what the most direct path would be.",
        },
      ],
    },
  },
  {
    slug: "ventas-crecen-rentabilidad-no",
    date: "2026-05-20",
    readTime: 6,
    tags: ["Rentabilidad", "Márgenes", "Retail"],
    title: {
      es: "Por qué tus ventas crecen pero tu rentabilidad no",
      en: "Why your sales grow but your profitability doesn't",
    },
    excerpt: {
      es: "Vender más no siempre significa ganar más. Si tu facturación sube pero el margen se achica, el problema está en los datos que todavía no estás mirando.",
      en: "Selling more doesn't always mean earning more. If your revenue grows but margins shrink, the problem lies in data you're not yet looking at.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Es uno de los escenarios más frustrantes en un negocio: el volumen de ventas sube mes a mes, el equipo trabaja más, el depósito está activo, pero a fin de mes la caja no refleja ese crecimiento. ¿Dónde se va la plata?",
        },
        {
          type: "paragraph",
          text: "La respuesta casi siempre está en la misma dirección: se están vendiendo más unidades, pero con menor margen. Y eso no se ve en el ticket promedio ni en el reporte de ventas estándar.",
        },
        {
          type: "heading",
          text: "El problema del mix de ventas",
        },
        {
          type: "paragraph",
          text: "No todos los productos aportan igual. Si en los últimos meses creciste impulsado por los productos de menor margen —porque son los que más se piden, los que tenés en oferta, o los que el equipo comercial prioriza— tu rentabilidad baja aunque el número total suba.",
        },
        {
          type: "paragraph",
          text: "Esto se llama degradación del mix, y es silenciosa: el sistema de ventas no la alerta porque el total facturado sigue creciendo.",
        },
        {
          type: "quote",
          text: "Crecer en volumen vendiendo lo que menos deja es una trampa. Cuanto más vendés, más perdés en términos relativos.",
        },
        {
          type: "heading",
          text: "Cómo detectarlo con datos",
        },
        {
          type: "list",
          items: [
            "Calculá el margen bruto por producto o categoría, no solo el total de la empresa.",
            "Comparalo entre períodos: ¿el margen de la categoría A era 38% hace 3 meses y ahora es 31%? Ahí está el problema.",
            "Cruzá margen con volumen vendido: si los productos de menor margen ganaron participación, encontraste la causa.",
            "Revisá también el impacto de descuentos no controlados: muchas veces el equipo comercial hace descuentos sin ver el efecto en el margen.",
          ],
        },
        {
          type: "heading",
          text: "El efecto de los costos variables ocultos",
        },
        {
          type: "paragraph",
          text: "Otro factor frecuente: los costos que crecen con el volumen pero que no siempre se asignan bien. Comisiones de venta, costos de logística, merma, embalaje diferencial por canal. Si vendés más pero esos costos crecen más rápido que la facturación, el margen se comprime aunque el precio de venta no haya cambiado.",
        },
        {
          type: "paragraph",
          text: "El análisis de contribución marginal por producto o canal es la herramienta para verlo: cuánto aporta realmente cada unidad vendida después de restar todos sus costos variables directos.",
        },
        {
          type: "heading",
          text: "Qué revisar primero",
        },
        {
          type: "list",
          items: [
            "Margen bruto por categoría en los últimos 3 meses: ¿subió o bajó?",
            "Participación de cada categoría en la facturación total: ¿cambió el mix?",
            "Descuentos aplicados por canal o vendedor: ¿hay un canal que sistematicamente opera con descuento?",
            "Costos variables asignados por producto: ¿están todos incluidos en el cálculo de margen?",
          ],
        },
        {
          type: "paragraph",
          text: "Con estos cuatro puntos claros, podés identificar en menos de una hora dónde está la pérdida de rentabilidad. Y a partir de ahí, tomar decisiones concretas: ajustar precios, cambiar el foco comercial, revisar descuentos, o replantear el mix.",
        },
        {
          type: "paragraph",
          text: "Si querés que hagamos juntos ese análisis para tu negocio, escribime. El diagnóstico inicial es sin costo y en la primera charla ya tenemos claridad sobre dónde mirar.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "It's one of the most frustrating scenarios in a business: sales volume grows month after month, the team works harder, the warehouse is busy, but at the end of the month the cash doesn't reflect that growth. Where does the money go?",
        },
        {
          type: "paragraph",
          text: "The answer almost always points in the same direction: more units are being sold, but with lower margins. And that doesn't show up in the average ticket or the standard sales report.",
        },
        {
          type: "heading",
          text: "The sales mix problem",
        },
        {
          type: "paragraph",
          text: "Not all products contribute equally. If in recent months your growth was driven by lower-margin products — because they're the most requested, on promotion, or the ones your sales team prioritizes — your profitability drops even as the total number rises.",
        },
        {
          type: "paragraph",
          text: "This is called mix degradation, and it's silent: your sales system doesn't alert you because total revenue keeps growing.",
        },
        {
          type: "quote",
          text: "Growing in volume by selling what yields the least is a trap. The more you sell, the more you lose in relative terms.",
        },
        {
          type: "heading",
          text: "How to detect it with data",
        },
        {
          type: "list",
          items: [
            "Calculate gross margin per product or category, not just the company total.",
            "Compare across periods: was the margin in category A 38% three months ago and now it's 31%? There's the problem.",
            "Cross margin with units sold: if lower-margin products gained share, you've found the cause.",
            "Also review the impact of uncontrolled discounts: the sales team often discounts without seeing the margin effect.",
          ],
        },
        {
          type: "heading",
          text: "The effect of hidden variable costs",
        },
        {
          type: "paragraph",
          text: "Another frequent factor: costs that grow with volume but aren't always properly assigned. Sales commissions, logistics costs, shrinkage, differential packaging by channel. If you sell more but those costs grow faster than revenue, margins compress even if the selling price hasn't changed.",
        },
        {
          type: "paragraph",
          text: "Contribution margin analysis by product or channel is the tool to see it: how much does each unit actually contribute after subtracting all its direct variable costs.",
        },
        {
          type: "heading",
          text: "What to review first",
        },
        {
          type: "list",
          items: [
            "Gross margin by category over the past 3 months: did it go up or down?",
            "Each category's share of total revenue: did the mix change?",
            "Discounts applied by channel or salesperson: is there a channel that systematically operates with discounts?",
            "Variable costs assigned per product: are they all included in the margin calculation?",
          ],
        },
        {
          type: "paragraph",
          text: "With these four points clear, you can identify in under an hour where the profitability loss is happening. From there, you make concrete decisions: adjust prices, shift commercial focus, review discounts, or rethink the mix.",
        },
        {
          type: "paragraph",
          text: "If you'd like to do that analysis together for your business, reach out. The initial diagnosis is free and in the first conversation we'll already have clarity on where to look.",
        },
      ],
    },
  },
  {
    slug: "inventario-muerto-como-detectarlo",
    date: "2026-05-12",
    readTime: 6,
    tags: ["Inventario", "Flujo de Caja", "Excel"],
    title: {
      es: "Inventario muerto: cómo detectarlo antes de que afecte tu flujo de caja",
      en: "Dead inventory: how to detect it before it damages your cash flow",
    },
    excerpt: {
      es: "El stock que no rota es dinero inmovilizado. Te explico cómo identificarlo con Excel y qué hacer antes de que sea un problema mayor.",
      en: "Inventory that doesn't move is frozen money. Learn how to identify it with Excel and what to do before it becomes a bigger problem.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Hay un tipo de problema en los negocios que es silencioso: el inventario que no se vende. No genera una alerta, no aparece en el estado de resultados como una pérdida, y muchas veces ni siquiera se ve porque está en el depósito. Pero está ahí, ocupando espacio y consumiendo capital.",
        },
        {
          type: "heading",
          text: "¿Qué es el inventario muerto?",
        },
        {
          type: "paragraph",
          text: 'El inventario muerto (también llamado stock sin movimiento) son aquellos productos que no registraron ninguna venta en un período determinado — típicamente 60, 90 o 180 días, según el rubro. No hay una definición universal: lo que importa es que vos definas el umbral relevante para tu negocio.',
        },
        {
          type: "paragraph",
          text: "El problema no es solo el espacio físico. Es el costo de oportunidad: ese dinero podría estar en productos que sí se venden, en capital de trabajo, o en mejoras operativas.",
        },
        {
          type: "heading",
          text: "Cómo identificarlo en Excel en 3 pasos",
        },
        {
          type: "list",
          items: [
            "Exportá tu stock actual con código de producto, descripción, cantidad y costo unitario.",
            "Cruzá ese stock con el historial de ventas de los últimos 90 días. Usá BUSCARV o SUMAR.SI para traer las unidades vendidas por producto.",
            "Los productos con ventas = 0 en ese período son tu inventario muerto. Calculá el valor total: cantidad × costo unitario.",
          ],
        },
        {
          type: "paragraph",
          text: "Lo que obtenés al final es un número concreto: cuánto capital tenés inmovilizado. En la mayoría de las PyMEs que analizo, este número sorprende. No es raro encontrar que entre el 15% y el 30% del valor del stock no tuvo movimiento en los últimos 3 meses.",
        },
        {
          type: "heading",
          text: "El análisis ABC como complemento",
        },
        {
          type: "paragraph",
          text: "El análisis ABC clasifica los productos en tres grupos según su participación en las ventas totales: A (el 20% de productos que genera el 80% de los ingresos), B (el siguiente 30%) y C (el 50% restante con menor impacto). Los productos C con bajo movimiento son los candidatos principales al stock muerto.",
        },
        {
          type: "quote",
          text: "Si un producto está en categoría C y no vendió nada en 90 días, es una señal clara de que algo hay que hacer: liquidar, devolver al proveedor o discontinuar.",
        },
        {
          type: "heading",
          text: "Qué hacer con el stock muerto",
        },
        {
          type: "list",
          items: [
            "Liquidar con descuento: recuperar aunque sea parte del costo es mejor que mantenerlo inmovilizado.",
            "Negociar devoluciones con el proveedor: muchos aceptan reposición de stock sin movimiento.",
            "Bundling: combinar productos sin rotación con productos de alta demanda.",
            "Discontinuar: si el costo de mantenerlo supera el beneficio, salir ordenadamente.",
          ],
        },
        {
          type: "heading",
          text: "Cómo prevenirlo",
        },
        {
          type: "paragraph",
          text: "La solución de fondo es establecer puntos de reorden basados en datos reales: cuánto vendés por semana, cuánto tarda en llegar el proveedor, y qué margen de seguridad necesitás. Esto evita comprar de más por inercia o por presión del vendedor.",
        },
        {
          type: "paragraph",
          text: "Si querés que revisemos juntos el estado de tu inventario y calculemos cuánto capital tenés inmovilizado, escribime. El diagnóstico inicial es sin costo.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "There's a type of business problem that's silent: inventory that doesn't sell. It doesn't generate an alert, doesn't appear on the income statement as a loss, and often isn't even visible because it's sitting in the warehouse. But it's there, taking up space and consuming capital.",
        },
        {
          type: "heading",
          text: "What is dead inventory?",
        },
        {
          type: "paragraph",
          text: "Dead inventory (also called non-moving stock) consists of products that recorded no sales over a given period — typically 60, 90, or 180 days, depending on the industry. There's no universal definition: what matters is that you define the threshold relevant to your business.",
        },
        {
          type: "paragraph",
          text: "The problem isn't just the physical space. It's the opportunity cost: that money could be in products that do sell, in working capital, or in operational improvements.",
        },
        {
          type: "heading",
          text: "How to identify it in Excel in 3 steps",
        },
        {
          type: "list",
          items: [
            "Export your current stock with product code, description, quantity, and unit cost.",
            "Cross-reference that stock with sales history from the past 90 days. Use VLOOKUP or SUMIF to pull units sold per product.",
            "Products with sales = 0 in that period are your dead inventory. Calculate the total value: quantity × unit cost.",
          ],
        },
        {
          type: "paragraph",
          text: "What you get at the end is a concrete number: how much capital you have tied up. In most SMEs I analyze, this number is surprising. It's not unusual to find that between 15% and 30% of inventory value had no movement in the past 3 months.",
        },
        {
          type: "heading",
          text: "ABC analysis as a complement",
        },
        {
          type: "paragraph",
          text: "ABC analysis classifies products into three groups based on their share of total sales: A (the 20% of products generating 80% of revenue), B (the next 30%), and C (the remaining 50% with the lowest impact). Category C products with low movement are the primary dead stock candidates.",
        },
        {
          type: "quote",
          text: "If a product is in category C and sold nothing in 90 days, it's a clear signal that action is needed: liquidate, return to supplier, or discontinue.",
        },
        {
          type: "heading",
          text: "What to do with dead stock",
        },
        {
          type: "list",
          items: [
            "Liquidate at a discount: recovering even part of the cost is better than keeping it frozen.",
            "Negotiate returns with the supplier: many accept stock replenishment for non-moving items.",
            "Bundling: combine low-rotation products with high-demand items.",
            "Discontinue: if the cost of maintaining it exceeds the benefit, exit in an orderly way.",
          ],
        },
        {
          type: "heading",
          text: "How to prevent it",
        },
        {
          type: "paragraph",
          text: "The root solution is to establish reorder points based on real data: how much you sell per week, how long your supplier takes to deliver, and what safety margin you need. This prevents over-buying out of habit or supplier pressure.",
        },
        {
          type: "paragraph",
          text: "If you'd like to review your inventory together and calculate how much capital you have tied up, reach out. The initial diagnosis is free.",
        },
      ],
    },
  },
  {
    slug: "el-error-mas-comun-en-reportes-excel",
    date: "2026-05-05",
    readTime: 5,
    tags: ["Excel", "Reportes", "Automatización"],
    title: {
      es: "El error más común al hacer reportes en Excel (y cómo corregirlo)",
      en: "The most common mistake when building Excel reports (and how to fix it)",
    },
    excerpt: {
      es: "La mayoría de las PyMEs invierte más tiempo construyendo reportes que usándolos. El problema no es Excel: es cómo se usa.",
      en: "Most SMEs spend more time building reports than using them. The problem isn't Excel — it's how it's used.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Excel es la herramienta de análisis más usada en las PyMEs de Latinoamérica. Y también la más mal usada. No porque sea mala — es poderosa — sino porque casi nadie la usa para lo que realmente importa: tomar decisiones.",
        },
        {
          type: "heading",
          text: "El síntoma más común",
        },
        {
          type: "paragraph",
          text: "Cada semana, alguien en el equipo arma un reporte. Copia datos del sistema, los pega en Excel, les da formato, hace algunas fórmulas, y manda el archivo por mail. El proceso tarda 2 o 3 horas. Y cuando llega la reunión, nadie sabe muy bien qué conclusión sacar de los números.",
        },
        {
          type: "paragraph",
          text: "El tiempo se va en construir el reporte, no en entenderlo.",
        },
        {
          type: "heading",
          text: "El error de fondo: construir para la herramienta, no para la decisión",
        },
        {
          type: "paragraph",
          text: "La mayoría de los reportes en Excel se construyen respondiendo a la pregunta: '¿qué datos tengo disponibles?' Pero la pregunta correcta es: '¿qué decisión necesito tomar y qué información me falta para tomarla?'",
        },
        {
          type: "quote",
          text: "Un reporte que muestra todo no explica nada. Un reporte que responde una sola pregunta bien vale mil.",
        },
        {
          type: "heading",
          text: "Los tres errores más frecuentes",
        },
        {
          type: "list",
          items: [
            "Múltiples fuentes de verdad: el archivo de ventas está en un lugar, el de costos en otro, el de stock en otro. Cada uno tiene fechas y formatos distintos. El resultado es inconsistencia.",
            "Copia manual de datos: si el proceso de actualizar el reporte depende de que alguien copie y pegue, hay riesgo de error en cada iteración.",
            "Sin contexto ni conclusión: el reporte muestra el número pero no dice si ese número es bueno, malo o esperado. El lector tiene que interpretarlo solo.",
          ],
        },
        {
          type: "heading",
          text: "Cómo corregirlo sin sistemas caros",
        },
        {
          type: "paragraph",
          text: "No hace falta un ERP nuevo ni una plataforma de BI para mejorar esto. Con Excel bien estructurado y Power Query, podés automatizar la carga de datos y estandarizar las fuentes.",
        },
        {
          type: "list",
          items: [
            "Definí UNA fuente de datos por variable (ventas, costos, stock) y actualizala desde ahí siempre.",
            "Usá Power Query para conectar y transformar los datos sin copiar nada manualmente.",
            "Agregá una fila de conclusión en cada reporte: '¿qué dice este número? ¿qué hay que hacer?'",
          ],
        },
        {
          type: "paragraph",
          text: "El objetivo no es el reporte más lindo ni el más completo. Es el que te dice qué hacer cada semana con cinco minutos de lectura.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "Excel is the most widely used analysis tool in Latin American SMEs. And also the most misused. Not because it's bad — it's powerful — but because almost no one uses it for what really matters: making decisions.",
        },
        {
          type: "heading",
          text: "The most common symptom",
        },
        {
          type: "paragraph",
          text: "Every week, someone on the team builds a report. They copy data from the system, paste it into Excel, format it, write some formulas, and email the file. The process takes 2 to 3 hours. And when the meeting comes around, nobody quite knows what conclusion to draw from the numbers.",
        },
        {
          type: "paragraph",
          text: "The time goes into building the report, not understanding it.",
        },
        {
          type: "heading",
          text: "The core mistake: building for the tool, not for the decision",
        },
        {
          type: "paragraph",
          text: "Most Excel reports are built answering the question: 'What data do I have available?' But the right question is: 'What decision do I need to make and what information am I missing to make it?'",
        },
        {
          type: "quote",
          text: "A report that shows everything explains nothing. A report that answers one question well is worth a thousand.",
        },
        {
          type: "heading",
          text: "The three most common mistakes",
        },
        {
          type: "list",
          items: [
            "Multiple sources of truth: the sales file is in one place, costs in another, stock in another. Each has different dates and formats. The result is inconsistency.",
            "Manual data copying: if the process of updating the report depends on someone copying and pasting, there's a risk of error in every iteration.",
            "No context or conclusion: the report shows the number but doesn't say whether that number is good, bad, or expected. The reader has to interpret it alone.",
          ],
        },
        {
          type: "heading",
          text: "How to fix it without expensive systems",
        },
        {
          type: "paragraph",
          text: "You don't need a new ERP or BI platform to improve this. With well-structured Excel and Power Query, you can automate data loading and standardize sources.",
        },
        {
          type: "list",
          items: [
            "Define ONE data source per variable (sales, costs, stock) and always update from there.",
            "Use Power Query to connect and transform data without copying anything manually.",
            "Add a conclusion row to every report: 'What does this number say? What needs to happen?'",
          ],
        },
        {
          type: "paragraph",
          text: "The goal isn't the prettiest or most complete report. It's the one that tells you what to do each week in five minutes of reading.",
        },
      ],
    },
  },
  {
    slug: "3-kpis-que-toda-pyme-deberia-revisar",
    date: "2026-04-28",
    readTime: 7,
    tags: ["KPIs", "Retail", "Business Intelligence"],
    title: {
      es: "3 KPIs que toda PyME debería revisar cada semana",
      en: "3 KPIs every SME should review every week",
    },
    excerpt: {
      es: "Muchas empresas miden decenas de indicadores pero no saben cuáles realmente importan. Estos tres son el punto de partida.",
      en: "Many companies track dozens of indicators but don't know which ones actually matter. These three are the starting point.",
    },
    content: {
      es: [
        {
          type: "paragraph",
          text: "Cada vez que analizo el sistema de métricas de una PyME, encuentro lo mismo: demasiados indicadores y poca claridad sobre cuáles son los que realmente mueven el negocio. El problema no es la falta de datos — es la falta de foco.",
        },
        {
          type: "paragraph",
          text: "Estos son los tres KPIs que recomiendo revisar todas las semanas, sin excepción, antes de agregar cualquier otro.",
        },
        {
          type: "heading",
          text: "1. Margen bruto por categoría",
        },
        {
          type: "paragraph",
          text: "El margen bruto agregado de la empresa dice poco. Lo que importa es el margen por categoría de producto, porque es ahí donde aparecen los problemas reales: una categoría puede estar vendiendo mucho pero perdiendo dinero en cada unidad.",
        },
        {
          type: "paragraph",
          text: "Cómo calcularlo: (Ventas netas - Costo de mercadería vendida) / Ventas netas × 100. Si tu margen bruto en una categoría bajó 3 puntos en dos semanas, hay algo que analizar: cambio de costos, descuentos no planificados, o mix de productos.",
        },
        {
          type: "quote",
          text: "Vendés mucho pero ganás poco. Ese es el síntoma de no tener el margen por categoría bajo la lupa.",
        },
        {
          type: "heading",
          text: "2. Rotación de inventario",
        },
        {
          type: "paragraph",
          text: "La rotación mide cuántas veces vendés y reponés tu stock en un período. Una rotación alta indica eficiencia; una baja, capital inmovilizado.",
        },
        {
          type: "paragraph",
          text: "Fórmula: Costo de mercadería vendida / Stock promedio del período. Si tu negocio tiene una rotación de 4, significa que cada trimestre renovás todo tu stock. Si es 1, hay algo que no está fluyendo.",
        },
        {
          type: "list",
          items: [
            "Rotación baja en toda la empresa: problema de ventas o sobrestock estructural.",
            "Rotación baja en categorías específicas: productos sin demanda o precios fuera de mercado.",
            "Rotación muy alta con quiebres de stock frecuentes: reposición lenta o pedidos insuficientes.",
          ],
        },
        {
          type: "heading",
          text: "3. Días de stock disponible (DSA)",
        },
        {
          type: "paragraph",
          text: "El DSA te dice cuántos días podés seguir vendiendo al ritmo actual antes de quedarte sin stock. Es el indicador que evita quiebres de stock y sobrestock al mismo tiempo.",
        },
        {
          type: "paragraph",
          text: "Fórmula: (Stock actual / Ventas promedio diarias). Si tu DSA es 45 días y tu proveedor tarda 15 días en entregar, tenés margen. Si el DSA es 12 días, ya estás en zona de riesgo.",
        },
        {
          type: "paragraph",
          text: "Lo valioso del DSA es que es un número de gestión, no solo de reporte: te dice cuándo hacer el próximo pedido.",
        },
        {
          type: "heading",
          text: "Por qué empezar con estos tres",
        },
        {
          type: "paragraph",
          text: "Margen, rotación y días de stock cubren las tres preguntas fundamentales de cualquier negocio de productos: ¿ganás por lo que vendés? ¿tu stock fluye? ¿cuándo necesitás reponerlo? Antes de medir NPS, satisfacción del cliente o decenas de variantes de conversión, estas tres métricas tienen que estar controladas.",
        },
        {
          type: "paragraph",
          text: "Si querés armar un tablero semanal con estos tres indicadores para tu negocio, puedo ayudarte a diseñarlo y automatizarlo en Power BI o Excel. Hablemos.",
        },
      ],
      en: [
        {
          type: "paragraph",
          text: "Every time I analyze an SME's metrics system, I find the same thing: too many indicators and too little clarity about which ones actually move the business. The problem isn't a lack of data — it's a lack of focus.",
        },
        {
          type: "paragraph",
          text: "These are the three KPIs I recommend reviewing every week, without exception, before adding any others.",
        },
        {
          type: "heading",
          text: "1. Gross margin by category",
        },
        {
          type: "paragraph",
          text: "The company's aggregate gross margin says little. What matters is the margin by product category, because that's where real problems appear: a category might be selling a lot but losing money on each unit.",
        },
        {
          type: "paragraph",
          text: "How to calculate it: (Net sales - Cost of goods sold) / Net sales × 100. If your gross margin in a category dropped 3 points in two weeks, there's something to analyze: cost changes, unplanned discounts, or product mix.",
        },
        {
          type: "quote",
          text: "You sell a lot but earn little. That's the symptom of not having category margin under a microscope.",
        },
        {
          type: "heading",
          text: "2. Inventory turnover",
        },
        {
          type: "paragraph",
          text: "Turnover measures how many times you sell and replenish your stock in a period. High turnover indicates efficiency; low turnover, tied-up capital.",
        },
        {
          type: "paragraph",
          text: "Formula: Cost of goods sold / Average stock for the period. If your business has a turnover of 4, it means you renew your entire stock every quarter. If it's 1, something isn't flowing.",
        },
        {
          type: "list",
          items: [
            "Low turnover across the whole company: sales problem or structural overstock.",
            "Low turnover in specific categories: products without demand or prices out of market.",
            "Very high turnover with frequent stockouts: slow replenishment or insufficient orders.",
          ],
        },
        {
          type: "heading",
          text: "3. Days of stock available (DSA)",
        },
        {
          type: "paragraph",
          text: "DSA tells you how many days you can keep selling at the current pace before running out of stock. It's the indicator that prevents stockouts and overstock at the same time.",
        },
        {
          type: "paragraph",
          text: "Formula: Current stock / Average daily sales. If your DSA is 45 days and your supplier takes 15 days to deliver, you have margin. If DSA is 12 days, you're already in the risk zone.",
        },
        {
          type: "paragraph",
          text: "The value of DSA is that it's a management number, not just a reporting one: it tells you when to place the next order.",
        },
        {
          type: "heading",
          text: "Why start with these three",
        },
        {
          type: "paragraph",
          text: "Margin, turnover, and days of stock cover the three fundamental questions of any product business: do you earn from what you sell? does your stock flow? when do you need to replenish it? Before measuring NPS, customer satisfaction, or dozens of conversion variants, these three metrics need to be under control.",
        },
        {
          type: "paragraph",
          text: "If you'd like to build a weekly dashboard with these three indicators for your business, I can help you design and automate it in Power BI or Excel. Let's talk.",
        },
      ],
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function formatDate(dateStr: string, lang: "es" | "en"): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString(lang === "es" ? "es-AR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
